/**
 * Food maths shared by the app, the server search route and the tests:
 * food shapes, nutrient scaling, the "is this data believable?" check,
 * local search and the calorie calculator (Mifflin–St Jeor).
 * No React, no browser APIs.
 */
import { editDistance, normalizeText, search } from '../search';
import { NUTRIENT_KEYS, type Activity, type FoodGoal, type FoodLog, type FoodPlan, type FoodProfile, type FoodSource, type Macros, type Micro, type NutrientKey, type Sex } from '../types';

/** Where the numbers come from (shown as a small badge). */
export type FoodKind = FoodSource;

export interface Serving {
  label: string;
  grams: number;
}

/** A food you can add: values per 100 g (or 100 ml for drinks). */
export interface Food {
  id: string;
  name: string;
  brand?: string;
  kind: FoodKind;
  per100: Macros;
  servings: Serving[];
  /** Home-cooked: depends on the recipe (shown as "~ approx"). */
  approx?: boolean;
  /** Oil can be set to less / normal / extra. */
  oil?: boolean;
  /** Drink: amounts in ml. */
  liquid?: boolean;
  /** Other nutrients per 100 g (only those the source measured). */
  micro?: Micro;
}

/**
 * The other nutrients shown in the app, with US FDA Daily Values (the % DV on
 * food labels, for a 2,000 kcal diet). Sugar has no daily value (it's total sugar).
 */
export const NUTRIENTS: { key: NutrientKey; label: string; unit: 'g' | 'mg' | 'µg'; dv: number | null }[] = [
  { key: 'fiber', label: 'Fibre', unit: 'g', dv: 28 },
  { key: 'sugar', label: 'Sugar', unit: 'g', dv: null },
  { key: 'satFat', label: 'Saturated fat', unit: 'g', dv: 20 },
  { key: 'cholesterol', label: 'Cholesterol', unit: 'mg', dv: 300 },
  { key: 'sodium', label: 'Sodium', unit: 'mg', dv: 2300 },
  { key: 'potassium', label: 'Potassium', unit: 'mg', dv: 4700 },
  { key: 'calcium', label: 'Calcium', unit: 'mg', dv: 1300 },
  { key: 'iron', label: 'Iron', unit: 'mg', dv: 18 },
  { key: 'magnesium', label: 'Magnesium', unit: 'mg', dv: 420 },
  { key: 'zinc', label: 'Zinc', unit: 'mg', dv: 11 },
  { key: 'vitaminA', label: 'Vitamin A', unit: 'µg', dv: 900 },
  { key: 'vitaminC', label: 'Vitamin C', unit: 'mg', dv: 90 },
  { key: 'folate', label: 'Folate', unit: 'µg', dv: 400 },
];

/** Upper limits that keep a mistyped value out (per 100 g). */
const MICRO_MAX: Record<NutrientKey, number> = {
  fiber: 100, sugar: 100, satFat: 100, cholesterol: 3000, sodium: 40000, potassium: 20000, calcium: 10000,
  iron: 500, magnesium: 2000, zinc: 200, vitaminA: 50000, vitaminC: 5000, folate: 10000,
};

/** Keeps only known, believable, non-negative numbers (rounded). Undefined when nothing is left. */
export function cleanMicro(m: unknown): Micro | undefined {
  if (!m || typeof m !== 'object') return undefined;
  const out: Micro = {};
  for (const k of NUTRIENT_KEYS) {
    const v = Number((m as Record<string, unknown>)[k]);
    if ((m as Record<string, unknown>)[k] === null || (m as Record<string, unknown>)[k] === undefined || !Number.isFinite(v) || v < 0 || v > MICRO_MAX[k]) continue;
    out[k] = Math.round(v * 100) / 100;
  }
  return Object.keys(out).length ? out : undefined;
}

/** Other nutrients for `grams` of a food. */
export function microFor(food: Pick<Food, 'micro'>, grams: number): Micro | undefined {
  if (!food.micro) return undefined;
  const f = grams / 100;
  const out: Micro = {};
  for (const [k, v] of Object.entries(food.micro) as [NutrientKey, number][]) out[k] = Math.round(v * f * 100) / 100;
  return out;
}

/** A day's other nutrients: totals, and how many of the foods had each one. */
export function sumMicro(logs: Pick<FoodLog, 'micro'>[]): { total: Micro; counted: Partial<Record<NutrientKey, number>> } {
  const total: Micro = {};
  const counted: Partial<Record<NutrientKey, number>> = {};
  for (const l of logs) {
    if (!l.micro) continue;
    for (const [k, v] of Object.entries(l.micro) as [NutrientKey, number][]) {
      total[k] = Math.round(((total[k] ?? 0) + v) * 100) / 100;
      counted[k] = (counted[k] ?? 0) + 1;
    }
  }
  return { total, counted };
}

export type OilLevel = 'less' | 'normal' | 'extra';
/** Fat added or removed per 100 g for less / extra oil (≈ ½ tsp per katori). */
export const OIL_FAT_PER_100G: Record<OilLevel, number> = { less: -3, normal: 0, extra: 3 };

export const r1 = (n: number) => Math.round(n * 10) / 10;

/** Nutrients for `grams` of a food (oil level only matters for oily dishes). */
export function nutrientsFor(food: Pick<Food, 'per100' | 'oil'>, grams: number, oil: OilLevel = 'normal'): Macros {
  const f = grams / 100;
  const extraFat = food.oil ? Math.max(-food.per100.fat, OIL_FAT_PER_100G[oil]) : 0;
  return {
    kcal: Math.round((food.per100.kcal + extraFat * 9) * f),
    protein: r1(food.per100.protein * f),
    carbs: r1(food.per100.carbs * f),
    fat: r1((food.per100.fat + extraFat) * f),
  };
}

/**
 * True when kcal roughly matches the macros (4 kcal/g protein and carbs, 9 kcal/g fat).
 * Catches typos and broken database rows. Fibre makes real foods read a little high,
 * so the margin is generous; very low-calorie foods are only checked loosely.
 */
export function believable(m: Macros): boolean {
  const vals = [m.kcal, m.protein, m.carbs, m.fat];
  if (vals.some((v) => !Number.isFinite(v) || v < 0)) return false;
  if (m.kcal > 902 || m.protein + m.carbs + m.fat > 101) return false;
  const fromMacros = 4 * m.protein + 4 * m.carbs + 9 * m.fat;
  if (m.kcal < 20 && fromMacros < 30) return true;
  return Math.abs(fromMacros - m.kcal) <= Math.max(20, m.kcal * 0.2);
}

export const sumMacros = (list: Macros[]): Macros =>
  list.reduce((a, x) => ({ kcal: a.kcal + x.kcal, protein: a.protein + x.protein, carbs: a.carbs + x.carbs, fat: a.fat + x.fat }), {
    kcal: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  });

/* ------------------------------------------------------------------ */
/* Search                                                               */
/* ------------------------------------------------------------------ */

export { normalizeText };

export interface Searchable {
  food: Food;
  /** Words of the name (count most) and of the other names. */
  nameWords: string[];
  aliasWords: string[];
}

export function makeSearchable(food: Food, aliases = ''): Searchable {
  return {
    food,
    nameWords: normalizeText(`${food.name} ${food.brand ?? ''}`).split(' ').filter(Boolean),
    aliasWords: normalizeText(aliases).split(' ').filter(Boolean),
  };
}

/** Foods matching the query (forgiving: typos, partial words, no spaces), best first. `boost` ranks e.g. recently eaten foods higher. */
export function searchFoods(list: Searchable[], query: string, limit = 30, boost?: (id: string) => number): Food[] {
  const run = (q: string) => search(list, q, (s) => s, limit, boost ? (s) => boost(s.food.id) : undefined).map((s) => s.food);
  const found = run(query);
  if (found.length) return found;
  // Nothing found: try again without words like "ki" / "sabzi" / "2" / "100g" and with common spellings ("aloo matar ki sabji").
  const simpler = foodWords(query).join(' ');
  return simpler && simpler !== normalizeText(query) ? run(simpler) : found;
}
const FILLER = new Set(['sabzi', 'sabji', 'subzi', 'subji', 'ki', 'ka', 'ke', 'da', 'di', 'de', 'nu', 'ni', 'wali', 'wala', 'wale', 'and', 'aur', 'or', 'with', 'n', 'of', 'the', 'a']);
const SPELLING: Record<string, string> = { aalu: 'aloo', alu: 'aloo', aaloo: 'aloo', mutter: 'matar', mattar: 'matar', gobhi: 'gobi', bhendi: 'bhindi', daal: 'dal', dhal: 'dal' };
const AMOUNT = /^(\d+([.,]\d+)?(g|gm|gms|gram|grams|kg|ml|l|pc|pcs)?|g|gm|gms|gram|grams|kg|ml|pc|pcs|piece|pieces)$/;

/** The words of a search that name the food: spellings unified, without "ki" / "and" / "2" / "100g". */
export function foodWords(query: string): string[] {
  return normalizeText(query)
    .split(' ')
    .map((w) => SPELLING[w] ?? w)
    .filter((w) => w && !FILLER.has(w) && !AMOUNT.test(w));
}

/** Endings that don't change the food: "cooked dal" is "Dal", "homemade poha" is "Poha". */
const PLAIN = new Set(['cooked', 'plain', 'homemade', 'home', 'made', 'style', 'fresh']);

/** One searched word is in the words: whole, as a start ("panee"), inside (4+ letters), or with one typo (5+ letters). */
function hasWord(q: string, words: string[]): boolean {
  return words.some(
    (w) => w === q || (q.length >= 3 && w.startsWith(q)) || (q.length >= 4 && w.includes(q)) || (q.length >= 5 && w[0] === q[0] && editDistance(q, w, 1) <= 1),
  );
}

/**
 * A food really is what was searched: every word of the search is in its names,
 * without the loose typo matching ("chana" is not "chawal"). Searches with no food words count as found.
 */
export function strongMatch(query: string, s: Pick<Searchable, 'nameWords' | 'aliasWords'>): boolean {
  const words = [...s.nameWords, ...s.aliasWords].map((w) => SPELLING[w] ?? w);
  return foodWords(query).every((q) => PLAIN.has(q) || hasWord(q, words));
}

/** Same food both ways: every word of each name is in the other (apart from "cooked", "plain"…). */
export function sameFood(name: string, s: Pick<Searchable, 'nameWords' | 'aliasWords'>, otherName: string): boolean {
  const mine = foodWords(name).filter((w) => !PLAIN.has(w));
  return strongMatch(name, s) && foodWords(otherName).every((w) => PLAIN.has(w) || hasWord(w, mine));
}

/* ------------------------------------------------------------------ */
/* Recent foods (from what you logged)                                  */
/* ------------------------------------------------------------------ */

export interface RecentFood {
  food: Food;
  /** What you had last time, to pre-fill the amount. */
  last: Pick<FoodLog, 'amount' | 'unit' | 'grams'>;
}

/** A logged food as a food you can add again (values worked back from what was logged). */
export function foodFromLog(l: FoodLog): Food {
  const f = l.grams > 0 ? 100 / l.grams : 0;
  const byWeight = l.unit === 'g' || l.unit === 'ml';
  return {
    id: l.foodId,
    name: l.name,
    kind: l.source,
    per100: { kcal: Math.round(l.kcal * f), protein: r1(l.protein * f), carbs: r1(l.carbs * f), fat: r1(l.fat * f) },
    servings: byWeight || l.amount <= 0 ? [] : [{ label: l.unit, grams: r1(l.grams / l.amount) }],
    liquid: l.unit === 'ml',
    micro: l.micro && l.grams > 0 ? microFor({ micro: l.micro }, 100 * (100 / l.grams)) : undefined,
  };
}

/** Foods you've logged, most recent first, one per food. Values come from the log itself. */
export function recentFoods(logs: FoodLog[], limit = 20): RecentFood[] {
  const seen = new Set<string>();
  const out: RecentFood[] = [];
  const sorted = [...logs].sort((a, b) => b.loggedAt - a.loggedAt);
  for (const l of sorted) {
    if (seen.has(l.foodId) || l.grams <= 0) continue;
    seen.add(l.foodId);
    out.push({ food: foodFromLog(l), last: { amount: l.amount, unit: l.unit, grams: l.grams } });
    if (out.length >= limit) break;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Know your calories (Mifflin–St Jeor)                                 */
/* ------------------------------------------------------------------ */

export const ACTIVITY: { id: Activity; label: string; hint: string; factor: number }[] = [
  { id: 'sitting', label: 'Mostly sitting', hint: 'Desk job, little walking', factor: 1.2 },
  { id: 'light', label: 'Light', hint: 'Walks, or gym 1–3 days a week', factor: 1.375 },
  { id: 'moderate', label: 'Moderate', hint: 'Gym or sport 3–5 days a week', factor: 1.55 },
  { id: 'active', label: 'Active', hint: 'Hard training 6–7 days a week', factor: 1.725 },
  { id: 'very', label: 'Very active', hint: 'Physical job + training', factor: 1.9 },
];

/** Calories your body burns at rest (Mifflin–St Jeor, 1990). */
export function bmr(p: Pick<FoodProfile, 'sex' | 'age' | 'heightCm' | 'weightKg'>): number {
  return 10 * p.weightKg + 6.25 * p.heightCm - 5 * p.age + (p.sex === 'male' ? 5 : -161);
}

/** Calories to stay at the same weight. */
export function maintenance(p: FoodProfile): number {
  return bmr(p) * (ACTIVITY.find((a) => a.id === p.activity)?.factor ?? 1.2);
}

const round10 = (n: number) => Math.round(n / 10) * 10;
/** Never suggest less than this (or less than the resting burn). */
const minKcal = (sex: Sex) => (sex === 'male' ? 1500 : 1200);

/**
 * A daily target for a plan. Lose ≈ 0.5 kg a week (−500 kcal, never below the
 * resting burn or 1200/1500), gain ≈ 0.25 kg a week (+300 kcal, lean bulk).
 * Protein 1.6 g/kg (2 g/kg while losing, to keep muscle), fat 25 % of calories,
 * carbs the rest.
 */
export function goalFor(p: FoodProfile, plan: Exclude<FoodPlan, 'custom'>): FoodGoal {
  const keep = maintenance(p);
  const kcal = round10(
    plan === 'lose' ? Math.max(keep - 500, minKcal(p.sex), bmr(p)) : plan === 'gain' ? keep + 300 : keep,
  );
  const protein = Math.round(p.weightKg * (plan === 'lose' ? 2 : 1.6));
  const fat = Math.round((kcal * 0.25) / 9);
  const carbs = Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4));
  return { plan, kcal, protein, carbs, fat, profile: p };
}

/** Macros (g) for a typed-in calorie target, same split as goalFor(). */
export function macrosForKcal(kcal: number, weightKg: number | null): Omit<Macros, 'kcal'> {
  const protein = Math.round(weightKg ? weightKg * 1.6 : (kcal * 0.25) / 4);
  const fat = Math.round((kcal * 0.25) / 9);
  return { protein, fat, carbs: Math.max(0, Math.round((kcal - protein * 4 - fat * 9) / 4)) };
}

/** Macro split in % of calories (should add up to 100). */
export interface MacroSplit {
  protein: number;
  carbs: number;
  fat: number;
}

/** Ready-made splits (protein / carbs / fat %). */
export const SPLIT_PRESETS: { id: string; label: string; split: MacroSplit }[] = [
  { id: 'balanced', label: 'Balanced', split: { protein: 25, carbs: 50, fat: 25 } },
  { id: 'high-protein', label: 'High protein', split: { protein: 35, carbs: 40, fat: 25 } },
  { id: 'low-carb', label: 'Low carb', split: { protein: 35, carbs: 25, fat: 40 } },
];

/** Grams for a calorie target and a % split: protein and carbs 4 kcal/g, fat 9 kcal/g. */
export function gramsFromSplit(kcal: number, split: MacroSplit): Omit<Macros, 'kcal'> {
  return {
    protein: Math.round((kcal * split.protein) / 100 / 4),
    carbs: Math.round((kcal * split.carbs) / 100 / 4),
    fat: Math.round((kcal * split.fat) / 100 / 9),
  };
}

/** The % split of a target in grams, as whole numbers that add up to exactly 100. */
export function splitFromGoal(goal: Macros): MacroSplit {
  if (!goal.kcal) return { protein: 25, carbs: 50, fat: 25 };
  const protein = Math.round(((goal.protein * 4) / goal.kcal) * 100);
  const fat = Math.round(((goal.fat * 9) / goal.kcal) * 100);
  return { protein, fat, carbs: Math.max(0, 100 - protein - fat) };
}

/* ------------------------------------------------------------------ */
/* Days                                                                 */
/* ------------------------------------------------------------------ */

/** "2026-11-13" + 1 → "2026-11-14" (local calendar days). */
export function addDays(date: string, n: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const t = new Date(y, m - 1, d + n);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

/** Days in a row with food logged, up to today (or yesterday, if today is still empty). */
export function foodStreak(dates: Set<string>, today: string): number {
  let d = dates.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (dates.has(d)) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}
