import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /how-to-increase-bench-press. Archetype "loaded bar": a charcoal page whose
 * hero is a side-on barbell drawn in CSS, 20 kg plates in grey and the small
 * 1.25 kg plates that break the plateau lit in red. The red "small step"
 * returns in the 6-week table and the fixes.
 * Accent: red #ef4444 (text #f87171) on charcoal #121214 (light FAQ band).
 * Main keywords: how to increase bench press, bench press stuck, bench press
 * plateau, increase bench press fast, bench press program.
 */

const PATH = '/how-to-increase-bench-press';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How to Increase Your Bench Press (Stuck? Fix It) | RepUp',
  description:
    'Bench press stuck? Why it happens and how to fix it: small 1.25 kg jumps, two bench days, technique cues, accessory lifts and a simple 6-week progression table.',
  keywords: [
    'how to increase bench press',
    'bench press stuck',
    'bench press plateau',
    'how to increase bench press fast',
    'bench press progression',
    'bench press program',
    'why is my bench not increasing',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Why is my bench press not increasing?',
    a: 'The usual reasons are doing the same weight and reps for weeks, too few sets for chest and triceps, weight jumps that are too big, a loose setup on the bench, or not enough sleep, food and protein. Fix one at a time and log every set so you can see what works.',
  },
  {
    q: 'How much should I increase my bench press each week?',
    a: 'Early on, 2.5 kg a week (or even every session) is common. After the first year, progress slows: one extra rep, or 2.5 kg every few weeks, is still real progress. Small plates of 1.25 kg each side make this much easier.',
  },
  {
    q: 'How many times a week should I bench?',
    a: 'Twice a week works well for many people: one heavier day with lower reps and one lighter day with more reps. Once a week can work too, but progress is often slower.',
  },
  {
    q: 'My gym has no 1.25 kg plates. What can I do?',
    a: 'Add reps instead of weight: stay at the same weight until you can do every set at the top of the rep range, then jump 2.5 kg. Some people also buy a pair of small plates or use dumbbell bench, where the jumps are 1–2 kg per hand.',
  },
  {
    q: 'Should I train to failure on bench press?',
    a: 'Not on most sets. Stopping 1–2 reps before failure lets you keep form clean and recover for the next session. Going to failure often, especially without a spotter or safety arms, adds risk for little gain.',
  },
  {
    q: 'How long does it take to add 10 kg to my bench?',
    a: 'It depends on how long you have trained. A beginner might do it in a couple of months; someone who has benched for years may need many months. Steady logging and small jumps are faster than big jumps that stall.',
  },
  {
    q: 'My shoulder hurts when I bench. What should I do?',
    a: 'Stop the exercise that hurts. Common causes are elbows flared out wide and the bar touching too high on the chest. If pain is sharp or stays after a few days of rest, see a doctor or physiotherapist before benching again.',
  },
];

const PLATES_LEFT = ['s', 'b'] as const; // small outside, big inside (mirrored on the right)

const REASONS: [string, string][] = [
  ['Same weight, same reps', '60 kg × 8 for six weeks. If nothing changes in your sets, your body has no reason to change either.'],
  ['Too little volume', 'Bench once a week, three sets, then done. Chest and triceps may need more hard sets than that to keep growing.'],
  ['Jumps too big', 'Going from 60 to 65 kg in one step is about 8% heavier. Reps crash, form breaks, and you drop back.'],
  ['Loose setup', 'Feet floating, shoulders rolled forward, bar bouncing off the chest. You lose strength before you even press.'],
  ['Poor recovery', 'Short sleep, little protein, or eating far below maintenance makes it hard to get stronger.'],
];

const FIXES: { t: string; body: string }[] = [
  {
    t: 'Make the jumps smaller',
    body: 'Add 1.25 kg each side (2.5 kg total), not 5 kg. If you only have 2.5 kg plates, add reps first: 3 × 6 → 3 × 8 at the same weight, then go up.',
  },
  {
    t: 'Bench twice a week',
    body: 'One heavy day (3 sets of 4–6) and one volume day (3 sets of 8–10 at about 80% of the heavy weight). Two different kinds of work, two chances a week to improve.',
  },
  {
    t: 'Use rep ranges, not fixed reps',
    body: 'A range like 4–6 tells you exactly when to add weight: when every set hits 6. Until then, beat last time by one rep.',
  },
  {
    t: 'Tighten your technique',
    body: 'Most people gain a few kilos from setup alone. See the cues below, and film one set from the side.',
  },
  {
    t: 'Add the right accessories',
    body: 'Triceps, shoulders and upper back all help the bench. Pick one or two from the table below for each bench day.',
  },
  {
    t: 'Sleep, eat, then deload',
    body: 'Aim for 7–9 hours of sleep and enough protein (many guides suggest around 1.6 g per kg of body weight). Every 6–8 weeks, take a lighter week.',
  },
];

const CUES: string[] = [
  'Feet flat on the floor, pushing into it',
  'Shoulder blades squeezed back and down',
  'Slight arch, but your bottom stays on the bench',
  'Grip so your forearms are vertical at the bottom',
  'Elbows tucked to about 45–70°, not flared straight out',
  'Lower under control to the lower chest; no bounce',
  'Press up and slightly back, over your shoulders',
];

const ACCESSORIES: [string, string, string][] = [
  ['Close-grip bench press', '3 × 6–8', 'Triceps and lockout'],
  ['Incline dumbbell press', '3 × 8–12', 'Upper chest and shoulders'],
  ['Dips or push-ups', '3 × 8–12', 'Chest and triceps volume'],
  ['Overhead press', '3 × 6–10', 'Shoulder strength'],
  ['Barbell or dumbbell row', '3 × 8–12', 'Upper back: a stable base to press from'],
  ['Triceps pushdown', '2–3 × 10–15', 'Extra triceps work, easy on joints'],
];

const PLAN: [string, string, string, string][] = [
  ['1', '57.5 kg · 3 × 5', '47.5 kg · 3 × 10', 'Start a little under your best'],
  ['2', '60 kg · 3 × 5', '50 kg · 3 × 8', '+2.5 kg on both days'],
  ['3', '62.5 kg · 3 × 4–5', '50 kg · 3 × 10', 'Heavy goes up, volume adds reps'],
  ['4', '62.5 kg · 3 × 5', '52.5 kg · 3 × 8', 'Own every rep at 62.5'],
  ['5', '65 kg · 3 × 3–5', '52.5 kg · 3 × 10', 'New heavy weight'],
  ['6', '50 kg · 2 × 5', '42.5 kg · 2 × 8', 'Lighter week (deload)'],
];

const STEPS = [
  { name: 'Plan two bench days', text: 'In your weekly plan, add Bench Press to two days, for example Monday (3 × 5) and Thursday (3 × 8), plus one or two accessories.' },
  { name: 'Load the bar right', text: 'Use the plate calculator to see which plates go on each side for 62.5 kg or any weight.' },
  { name: 'Log every set', text: 'Type kg and reps, tick each set. RepUp shows last time and suggests today’s target, so a small step up is never forgotten.' },
  { name: 'Watch the trend', text: 'Your Bench Press chart shows heaviest weight and estimated max. Flat for 3 weeks? Change one thing from the list above.' },
];

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#f87171] underline decoration-[#f87171]/50 underline-offset-4 hover:decoration-[#f87171]">
      {children}
    </Link>
  );
}

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#f87171] uppercase';

function Plate({ kind }: { kind: 's' | 'b' }) {
  return kind === 'b' ? (
    <span className="h-28 w-4 rounded-[3px] bg-gradient-to-r from-[#52525b] to-[#3f3f46] sm:h-36 sm:w-5" />
  ) : (
    <span className="h-11 w-2.5 rounded-[2px] bg-[#ef4444] shadow-[0_0_18px_rgba(239,68,68,0.6)] sm:h-14 sm:w-3" />
  );
}

export default function HowToIncreaseBenchPressPage() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#121214] text-white"
      jsonLd={[
        appLd('Free gym workout tracker: log your bench press set by set, see last time and today’s target, and chart your estimated max.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'How to increase bench press'),
        howToLd(
          'How to increase your bench press',
          FIXES.map((f) => ({ name: f.t, text: f.body })),
        ),
      ]}
    >
      {/* Hero: loaded bar */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 50% at 50% 100%, rgba(239,68,68,0.16), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#f87171]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-white text-[#121214] hover:bg-white/90"
        />
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-10 pb-16 text-center sm:px-6 md:pt-16 md:pb-20">
          <p className="rounded-full border border-[#ef4444]/40 bg-[#ef4444]/10 px-3 py-1 text-xs font-medium text-[#fca5a5]">
            Bench press stuck? Start here
          </p>
          <h1 className="mt-6 text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl">
            How to increase your bench press: <span className="text-[#f87171]">small steps, logged</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
            Why your bench gets stuck, six fixes that work for most people, and a simple 6-week plan you can start on Monday.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={SIGNUP_HREF}
              className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-black/30 hover:bg-[#00b84f]"
            >
              Track my bench free
            </Link>
            <a href="#plan" className="rounded-xl border border-white/20 px-6 py-3.5 text-base font-semibold hover:bg-white/5">
              See the 6-week plan
            </a>
          </div>

          {/* The bar */}
          <figure
            className="mt-14 w-full max-w-[640px]"
            role="img"
            aria-label="A barbell loaded to 62.5 kg: a 20 kg plate and a small red 1.25 kg plate on each side of a 20 kg bar"
          >
            <div aria-hidden className="flex items-center">
              <span className="h-3 w-5 rounded-l-full bg-[#a1a1aa] sm:w-8" />
              {PLATES_LEFT.map((k, i) => (
                <Plate key={`l${i}`} kind={k} />
              ))}
              <span className="h-5 w-2 bg-[#d4d4d8]" />
              <span className="h-2 flex-1 bg-gradient-to-b from-[#e4e4e7] to-[#71717a]" />
              <span className="h-5 w-2 bg-[#d4d4d8]" />
              {[...PLATES_LEFT].reverse().map((k, i) => (
                <Plate key={`r${i}`} kind={k} />
              ))}
              <span className="h-3 w-5 rounded-r-full bg-[#a1a1aa] sm:w-8" />
            </div>
            <figcaption aria-hidden className="mt-6 grid grid-cols-3 gap-2 text-left text-xs sm:text-sm [&>*]:min-w-0">
              <span className="rounded-xl border border-white/10 bg-white/5 p-3">
                <span className="block text-white/50">Last week</span>
                <span className="font-semibold tabular-nums">60 kg × 5</span>
              </span>
              <span className="rounded-xl border border-[#ef4444]/50 bg-[#ef4444]/10 p-3">
                <span className="block text-[#fca5a5]">Add</span>
                <span className="font-semibold tabular-nums">1.25 kg / side</span>
              </span>
              <span className="rounded-xl border border-white/10 bg-white/5 p-3">
                <span className="block text-white/50">This week</span>
                <span className="font-semibold tabular-nums">62.5 kg × 5</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="border-y border-white/10 bg-[#1a1a1d]">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
          <h2 className={kick}>Short answer: how do I increase my bench press?</h2>
          <p className="text-xl leading-relaxed text-white sm:text-2xl">
            Bench twice a week, one heavier day (3 × 4–6) and one lighter day (3 × 8–10). Add the smallest step you can, 1.25 kg each
            side or one rep, whenever every set hits the top of its range. Keep a tight setup, add triceps and upper-back work, sleep and
            eat enough, and take a lighter week every 6–8 weeks. Log every set so you always know what to beat.
          </p>
        </div>
      </section>

      {/* Why stuck */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>The usual suspects</p>
        <h2 className={h2}>Why your bench press is stuck</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 [&>*]:min-w-0">
          {REASONS.map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-white/10 bg-[#1a1a1d] p-5">
              <span className="text-sm font-bold text-[#f87171] tabular-nums">0{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold text-balance">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-white/70">
          Not sure which one is yours? Your log usually tells you. If the same numbers sit there for weeks, start with reasons 1–3. See{' '}
          <L href="/how-to-track-workout-progress">how to track workout progress</L>.
        </p>
      </section>

      {/* Fixes */}
      <section className="border-y border-white/10 bg-[#1a1a1d]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The fixes</p>
          <h2 className={h2}>6 ways to get your bench moving again</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {FIXES.map((f, i) => (
              <li key={f.t} className="flex gap-4 rounded-2xl border border-white/10 bg-[#121214] p-6">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#ef4444] font-bold text-white tabular-nums">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{f.t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/65">{f.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.2fr] [&>*]:min-w-0">
            <div className="rounded-3xl border border-white/10 bg-[#121214] p-6 sm:p-8">
              <h3 className="text-xl font-semibold">Technique cues</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {CUES.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-[15px] leading-relaxed text-white/80">
                    <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-[#ef4444]" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0">
              <h3 className="mb-4 text-xl font-semibold">Accessory lifts for a bigger bench</h3>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121214]">
                <table className="w-full min-w-[440px] text-left text-sm">
                  <thead className="bg-white/5 text-white/70">
                    <tr>
                      <th scope="col" className="p-4 font-semibold">Exercise</th>
                      <th scope="col" className="p-4 font-semibold">Sets × reps</th>
                      <th scope="col" className="p-4 font-semibold">Helps with</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {ACCESSORIES.map(([ex, sr, why]) => (
                      <tr key={ex}>
                        <th scope="row" className="p-4 font-medium">{ex}</th>
                        <td className="p-4 font-semibold text-[#fca5a5] tabular-nums">{sr}</td>
                        <td className="p-4 text-white/65">{why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-week plan */}
      <section id="plan" className="scroll-mt-8 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>The plan</p>
        <h2 className={h2}>A simple 6-week bench press progression</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/70">
          Example for someone whose best recent set is <b className="text-white">60 kg × 6</b>. Scale it to you: start about 5% under
          your best, and use the same steps. Rest 2–3 minutes between heavy sets.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-[#1a1a1d]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-white/5 text-white/70">
              <tr>
                <th scope="col" className="p-4 font-semibold">Week</th>
                <th scope="col" className="p-4 font-semibold text-[#f87171]">Day 1: heavy</th>
                <th scope="col" className="p-4 font-semibold">Day 2: volume</th>
                <th scope="col" className="p-4 font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {PLAN.map(([w, heavy, vol, note]) => (
                <tr key={w} className={w === '6' ? 'bg-white/[0.03]' : undefined}>
                  <th scope="row" className="p-4 font-medium tabular-nums">Week {w}</th>
                  <td className="p-4 font-semibold text-[#fca5a5] tabular-nums">{heavy}</td>
                  <td className="p-4 text-white/80 tabular-nums">{vol}</td>
                  <td className="p-4 text-white/60">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
          {[
            ['Missed reps?', 'If week 5 goes 65 × 5, 4, 3, repeat the week instead of adding weight. That still counts as progress.'],
            ['After week 6', 'Start the next 6 weeks at about 60–62.5 kg on the heavy day, and climb past your old best.'],
            ['Check your max', 'Put your best set into the 1 rep max calculator before and after, and compare.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-[#1a1a1d] p-5">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-white/65">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] text-white/60">
          Calculator: <L href="/one-rep-max-calculator">1 rep max calculator</L>. Where bench fits in a full week:{' '}
          <L href="/upper-lower-split">upper lower split</L>.
        </p>
      </section>

      {/* Deload + safety */}
      <section className="border-y border-white/10 bg-[#1a1a1d]">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 [&>*]:min-w-0">
          <div className="rounded-3xl border border-white/10 bg-[#121214] p-6 sm:p-8">
            <p className={kick}>Deload</p>
            <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">When to take a lighter week</h2>
            <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-white/75">
              <li>Your bench has been flat or dropping for 2–3 weeks</li>
              <li>Shoulders, elbows or wrists ache before you start</li>
              <li>You have trained hard for about 6–8 weeks</li>
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-white/60">
              Use about 80% of your normal weights and half the sets for one week. Then go back to the plan. Most people come back
              stronger, not weaker.
            </p>
          </div>
          <div className="rounded-3xl border border-[#ef4444]/40 bg-[#ef4444]/10 p-6 sm:p-8">
            <p className={kick}>Safety</p>
            <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Bench safely</h2>
            <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-white/80">
              <li>Use a spotter, or set safety arms just below chest height for heavy sets</li>
              <li>Don’t use a thumbless grip; wrap your thumbs around the bar</li>
              <li>Sharp pain in the shoulder or chest: stop the set</li>
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-[#fecaca]">
              Pain that stays after a few days of rest is a reason to see a doctor or physiotherapist, not to push through.
            </p>
          </div>
        </div>
      </section>

      {/* Ask coach */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <div className="rounded-3xl border border-white/10 bg-[#1a1a1d] p-6 sm:p-10">
          <p className={kick}>Ask Coach in RepUp</p>
          <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">“Why is my bench press stuck?”</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-white/75">
            That exact question is one of the starter questions in RepUp’s Ask Coach. Coach looks at a short summary of your own last 4
            weeks of logged workouts, so the answer can use your real numbers, like how long your bench has been at the same weight. It
            replies in English, Hindi or Hinglish. Coach is an AI helper, not a doctor; for pain or injury, see a physiotherapist.
          </p>
        </div>
      </section>

      {/* Log it */}
      <section className="border-t border-white/10 bg-[#1a1a1d]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="log" className="-rotate-2" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>How to run this plan in RepUp</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/70">
              RepUp is a free workout tracker: you type kg and reps, it remembers last time and tells you when to go up. Works offline at
              the gym.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.name} className="rounded-2xl border border-white/10 bg-[#121214] p-5">
                  <span className="text-sm font-bold text-[#f87171] tabular-nums">0{i + 1}</span>
                  <h3 className="mt-1 font-semibold">{s.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/65">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 leading-relaxed text-white/70">
              More on the small-steps idea: <L href="/progressive-overload-tracker">progressive overload tracker</L>. Eating enough? Check
              the <L href="/protein-calculator">protein calculator</L>.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#fafafa] pt-4 text-[#0a0a0a]">
        <FaqSection faqs={FAQS} title="Bench press: questions" />
        <CtaBand title="Your next bench PR starts with 1.25 kg." body="Free, no ads. Log every set, see last time, beat it." />
      </div>
    </LandingShell>
  );
}
