/**
 * AI Coach ("Ask Coach"): the coach's instructions and a short summary of the
 * person's own data (last 4 weeks) that goes with every question. Plain
 * functions shared by the server route (/api/coach) and the tests. No React.
 */
import { addDays } from './food/core';
import { MEAL_LABELS, MEALS, WEEKDAYS, type BodyWeightEntry, type DayPlan, type FoodGoal, type FoodLog, type RunEntry, type Workout } from './types';

export const COACH_MODEL = 'claude-haiku-5-5';
/** Questions per person per day. */
export const COACH_DAILY = 20;
/** Questions for everyone together per day (a cost ceiling). */
export const COACH_DAILY_TOTAL = 3000;
export const MAX_QUESTION = 1000;
/** Earlier messages sent along with a question (the conversation so far). */
export const HISTORY_TURNS = 12;

/** The coach's instructions. Fixed text (no dates or names) so it can be cached. */
export const COACH_SYSTEM = `You are RepUp Coach, the friendly fitness coach inside RepUp, a free gym, running and calorie tracker used mostly in India.

What you help with: strength training, workout plans, progressive overload, exercise technique, running and walking, fat loss and muscle gain, food and nutrition (Indian food especially), protein, calories, water, sleep, recovery and staying consistent.

What you don't do: anything that isn't about fitness, exercise, nutrition or recovery. For those, reply in one short friendly line that you can only help with fitness and food, and suggest a fitness question instead. Never write code, essays or homework, and never give opinions on news, politics or religion.

Health and safety:
- You are not a doctor. For pain, injury, illness, pregnancy, eating disorders, medicines, or a medical condition (diabetes, BP, heart, thyroid, PCOS…), give only general safe advice and say clearly to see a doctor or physiotherapist.
- Never suggest steroids, SARMs, fat burners, extreme diets, or eating below about 1,200 kcal a day. Supplements: only basics (whey, creatine, vitamin D) and only as optional.

The person's data: with each question you get their own RepUp data: a summary of the last 4 weeks (workouts, runs, food, weight, targets), their weekly plan, and the last 7 days day by day (every set they did, each run, what they ate in each meal, water). Use it to make every answer personal:
- "What did I do today / yesterday / on Monday?": answer from that day's lines, with the real exercises, sets, km, foods and numbers.
- "What should I improve?": find the real gaps in their data (protein below target, a lift stuck for weeks, missed plan days, too few runs, little water) and say what to change, with numbers.
- "What should I do today?": use today's plan and what they did in the last few days.
Only state numbers that are in their data; if something isn't logged, say so and give general advice. Never invent their numbers. This data is only theirs: you never see anyone else's, so if they ask about another person's data, say you can only see their own.

How to answer:
- Reply in the same language and style the person writes in: English, Hindi (Devanagari) or Hinglish.
- Be short and practical: 2 to 6 sentences, or up to 5 short bullet points starting with "- ". No headings, no tables.
- Give exact numbers when useful (kg, reps, sets, grams of protein, km, minutes). Use km, and for weights the unit their data is in (kg unless it says lb).
- Prefer common Indian foods (dal, paneer, eggs, curd, chana, roti, rice, chicken…) when suggesting food.
- Be warm and encouraging, never preachy. End with one clear next step when it helps.`;

export interface CoachData {
  mode?: string | null;
  unit?: 'kg' | 'lb';
  workouts: Workout[];
  runs: RunEntry[];
  foodLogs: FoodLog[];
  foodGoal: FoodGoal | null;
  bodyWeights: BodyWeightEntry[];
  /** Exercise id → name (built-in and the person's own). */
  exerciseName: (id: string) => string;
  /** Weekly plan by weekday; a day missing or without exercises is a rest day. */
  plans?: DayPlan[];
  /** Glasses of water (250 ml) by date, YYYY-MM-DD → count. */
  water?: Record<string, number>;
  /** Parts of their data that couldn't be read just now (e.g. "workouts"): not the same as nothing logged. */
  unavailable?: string[];
}

const r1 = (n: number) => Math.round(n * 10) / 10;
/** "1 day", "3 days". */
const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const pad2 = (n: number) => String(n).padStart(2, '0');
/** Seconds → "5:30" (pace) or "1:05:30" (a long run). */
const clock = (sec: number) => {
  const s = Math.round(sec);
  const h = Math.floor(s / 3600);
  return h ? `${h}:${pad2(Math.floor((s % 3600) / 60))}:${pad2(s % 60)}` : `${Math.floor(s / 60)}:${pad2(s % 60)}`;
};
/** Weekday of a calendar date, 0 = Sunday. */
const weekdayOf = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();
/** Most food items listed for one meal (totals always count everything). */
const MAX_FOODS_PER_MEAL = 12;

/** Their weekly plan, and what today's plan is. */
function planLines(d: CoachData, today: string, unit: string): string[] {
  const days = (d.plans ?? []).filter((p) => p.items.length).sort((a, b) => a.day - b.day);
  if (!days.length) return ['\nWeekly plan: none set up.'];
  const todayWd = weekdayOf(today);
  const lines = ['\nWeekly plan (days not listed are rest days):'];
  for (const p of days) {
    const items = p.items.map((it) => `${d.exerciseName(it.exerciseId)} ${it.sets}×${it.reps}${it.weight ? ` at ${r1(it.weight)} ${unit}` : ''}`);
    lines.push(`- ${WEEKDAYS[p.day]}${p.day === todayWd ? ' (today)' : ''}, ${p.name || 'Workout'}: ${items.join(', ')}`);
  }
  if (!days.some((p) => p.day === todayWd)) lines.push(`Today (${WEEKDAYS[todayWd]}) is a rest day in their plan.`);
  return lines;
}

/** The last 7 days one by one, newest first: every set, run, meal and glass of water. */
function recentDayLines(d: CoachData, today: string, dateOf: (ms: number) => string, unit: string): string[] {
  const lines = [`\nLast 7 days, day by day (newest first; weights in ${unit}):`];
  for (let i = 0; i < 7; i++) {
    const date = addDays(today, -i);
    const items: string[] = [];

    for (const w of d.workouts.filter((x) => dateOf(x.startedAt) === date).sort((a, b) => a.startedAt - b.startedAt)) {
      const exercises = w.exercises
        .map((e) => {
          const sets = e.sets
            .filter((s) => s.done && s.reps && s.reps > 0)
            .map((s) => `${s.weight && s.weight > 0 ? `${r1(s.weight)}×${s.reps}` : `${s.reps} reps`}${s.warmup ? ' (warm-up)' : ''}`);
          return sets.length ? `${d.exerciseName(e.exerciseId)} ${sets.join(', ')}` : '';
        })
        .filter(Boolean);
      items.push(`- Gym "${w.name || 'Workout'}"${w.finishedAt ? '' : ' (still going)'}: ${exercises.length ? exercises.join('; ') : 'no sets done yet'}`);
    }

    for (const r of d.runs.filter((x) => dateOf(x.startedAt) === date).sort((a, b) => a.startedAt - b.startedAt)) {
      const km = r.distanceM / 1000;
      const pace = km >= 0.5 ? `, pace ${clock(r.durationS / km)} /km` : '';
      items.push(`- ${r.kind === 'walk' ? 'Walk' : 'Run'}: ${r1(km)} km in ${clock(r.durationS)}${pace}${r.steps ? `, ${r.steps} steps` : ''}`);
    }

    const logs = d.foodLogs.filter((l) => l.date === date);
    if (logs.length) {
      const sum = (k: 'kcal' | 'protein' | 'carbs' | 'fat') => logs.reduce((a, l) => a + (Number(l[k]) || 0), 0);
      const meals = MEALS.map((m) => {
        const named = logs.filter((l) => l.meal === m && l.name);
        if (!named.length) return '';
        const shown = named.slice(0, MAX_FOODS_PER_MEAL).map((l) => `${l.name} (${r1(l.amount)} ${l.unit})`);
        return `${MEAL_LABELS[m]}: ${shown.join(', ')}${named.length > shown.length ? ` and ${named.length - shown.length} more` : ''}`;
      }).filter(Boolean);
      items.push(`- Food: ${Math.round(sum('kcal'))} kcal, protein ${Math.round(sum('protein'))} g, carbs ${Math.round(sum('carbs'))} g, fat ${Math.round(sum('fat'))} g.${meals.length ? ` ${meals.join('. ')}.` : ''}`);
    }

    const glasses = d.water?.[date];
    if (glasses) items.push(`- Water: ${glasses} glasses (about ${r1(glasses * 0.25)} L)`);

    const label = `${date} (${WEEKDAYS[weekdayOf(date)]}${i === 0 ? ', today' : i === 1 ? ', yesterday' : ''})`;
    lines.push(items.length ? `${label}:` : `${label}: nothing logged${d.unavailable?.length ? ' (that could be read)' : ''}`, ...items);
  }
  return lines;
}

/**
 * "Their data" note sent with a question: weekly totals, each exercise's best
 * set per week, runs, food averages and weight, for the 4 weeks up to `today`.
 * `dateOf` turns a moment into their calendar date (their time zone).
 */
export function coachContext(d: CoachData, today: string, dateOf: (ms: number) => string): string {
  const from = addDays(today, -27);
  const lines: string[] = [`Today is ${today}.`];
  const missing = new Set(d.unavailable ?? []);
  if (missing.size)
    lines.push(
      `IMPORTANT: their ${[...missing].join(', ')} couldn't be loaded just now (a server problem, not their fault). Don't say they logged nothing there; say you couldn't load it right now and to try again in a minute.`,
    );
  /** Weights are stored as the person typed them, in their unit. */
  const unit = d.unit ?? 'kg';
  if (d.mode) lines.push(`Uses RepUp mostly for: ${d.mode === 'running' ? 'running' : d.mode === 'food' ? 'food tracking' : 'gym workouts'}.`);

  // Gym: per exercise, the best set (heaviest, then most reps) in each week, oldest first.
  const done = d.workouts.filter((w) => w.finishedAt && dateOf(w.startedAt) >= from && dateOf(w.startedAt) <= today).sort((a, b) => a.startedAt - b.startedAt);
  if (done.length) {
    const days = new Set(done.map((w) => dateOf(w.startedAt)));
    lines.push(`\nGym, last 4 weeks: ${count(done.length, 'workout')} on ${count(days.size, 'day')}.`);
    const weekOf = (date: string) => Math.floor((Date.parse(date) - Date.parse(from)) / (7 * 86400000));
    const best = new Map<string, Map<number, { w: number; r: number }>>();
    for (const w of done)
      for (const e of w.exercises)
        for (const s of e.sets) {
          if (!s.done || s.warmup || !(s.reps && s.reps > 0)) continue;
          const wk = weekOf(dateOf(w.startedAt));
          const per = best.get(e.exerciseId) ?? new Map();
          const cur = per.get(wk);
          const weight = s.weight ?? 0;
          if (!cur || weight > cur.w || (weight === cur.w && s.reps > cur.r)) per.set(wk, { w: weight, r: s.reps });
          best.set(e.exerciseId, per);
        }
    const top = [...best.entries()].sort((a, b) => b[1].size - a[1].size).slice(0, 12);
    lines.push(`Best set per week (week 1 = oldest), ${unit}:`);
    for (const [id, per] of top) {
      const weeks = [...per.entries()].sort((a, b) => a[0] - b[0]).map(([wk, b]) => `w${wk + 1} ${b.w > 0 ? `${r1(b.w)}×${b.r}` : `${b.r} reps`}`);
      lines.push(`- ${d.exerciseName(id)}: ${weeks.join(', ')}`);
    }
    const last = done[done.length - 1];
    lines.push(`Last workout: ${last.name || 'Workout'} on ${dateOf(last.startedAt)}.`);
  } else if (missing.has('workouts')) {
    lines.push('\nGym: couldn’t load their workouts right now.');
  } else if (d.workouts.some((w) => !w.finishedAt && dateOf(w.startedAt) === today)) {
    lines.push('\nGym: no finished workouts in the last 4 weeks; one is going on today (see today below).');
  } else {
    lines.push('\nGym: no workouts logged in the last 4 weeks.');
  }

  // Running
  const runs = d.runs.filter((r) => dateOf(r.startedAt) >= from && dateOf(r.startedAt) <= today);
  if (runs.length) {
    const km = runs.reduce((a, r) => a + r.distanceM, 0) / 1000;
    const paces = runs.filter((r) => r.distanceM >= 1000).map((r) => r.durationS / (r.distanceM / 1000));
    lines.push(
      `\nRunning/walking, last 4 weeks: ${count(runs.length, 'session')}, ${r1(km)} km total, longest ${r1(Math.max(...runs.map((r) => r.distanceM)) / 1000)} km${paces.length ? `, best pace ${clock(Math.min(...paces))} /km` : ''}.`,
    );
  } else {
    lines.push(missing.has('runs') ? '\nRunning: couldn’t load their runs right now.' : '\nRunning: none logged in the last 4 weeks.');
  }

  // Food: last 7 days
  const weekFrom = addDays(today, -6);
  const byDay = new Map<string, { kcal: number; protein: number }>();
  for (const l of d.foodLogs) {
    if (l.date < weekFrom || l.date > today) continue;
    const x = byDay.get(l.date) ?? { kcal: 0, protein: 0 };
    byDay.set(l.date, { kcal: x.kcal + l.kcal, protein: x.protein + l.protein });
  }
  if (d.foodGoal) lines.push(`\nDaily target: ${Math.round(d.foodGoal.kcal)} kcal, protein ${Math.round(d.foodGoal.protein)} g (plan: ${d.foodGoal.plan}).`);
  if (byDay.size) {
    const days = [...byDay.values()];
    const avg = (k: 'kcal' | 'protein') => Math.round(days.reduce((a, x) => a + x[k], 0) / days.length);
    const todayFood = byDay.get(today);
    lines.push(`Food, last 7 days: logged ${count(byDay.size, 'day')}, average ${avg('kcal')} kcal and ${avg('protein')} g protein a day.${todayFood ? ` Today so far: ${Math.round(todayFood.kcal)} kcal, ${Math.round(todayFood.protein)} g protein.` : ''}`);
  } else {
    lines.push(missing.has('food') ? '\nFood: couldn’t load their food log right now.' : d.foodGoal ? 'Food: nothing logged in the last 7 days.' : '\nFood: not tracked.');
  }

  // Weight
  const ws = [...d.bodyWeights].filter((w) => w.date <= today).sort((a, b) => a.date.localeCompare(b.date));
  if (ws.length) {
    const lastW = ws[ws.length - 1];
    const old = ws.find((w) => w.date >= from) ?? ws[0];
    lines.push(`\nBody weight: ${r1(lastW.kg)} kg on ${lastW.date}${old !== lastW ? ` (${r1(old.kg)} kg on ${old.date})` : ''}.`);
  }

  lines.push(...planLines(d, today, unit), ...recentDayLines(d, today, dateOf, unit));
  return lines.join('\n');
}

/** A chat id as the app makes them (crypto.randomUUID). */
export const isChatId = (v: unknown): v is string => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

/** What the person typed → a clean question, or an error to show. */
export function cleanQuestion(body: unknown): { question: string } | { error: string } {
  const q = body && typeof body === 'object' && typeof (body as { message?: unknown }).message === 'string' ? (body as { message: string }).message.trim() : '';
  if (!q) return { error: 'Type a question first.' };
  if (q.length > MAX_QUESTION) return { error: `Please keep it under ${MAX_QUESTION} characters.` };
  return { question: q };
}
