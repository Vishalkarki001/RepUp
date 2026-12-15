import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /upper-lower-split. Archetype "quadrant": a near-black hero whose visual is a
 * 2 × 2 square cut by a horizontal line, upper days above it and lower days
 * below it, A on the left (heavier) and B on the right (more reps). The four
 * workout cards below keep the same 2 × 2 layout.
 * Accent: green #00c853 (light text #8dffb8, dark text #00873a) on near-black #06120b.
 * Main keywords: upper lower split, 4 day upper lower split, upper lower
 * workout plan, upper lower split vs ppl, upper body lower body split.
 */

const PATH = '/upper-lower-split';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Upper Lower Split: 4-Day Workout Plan | RepUp',
  description:
    'A 4-day upper lower split with sets and reps for Upper A, Lower A, Upper B and Lower B, week layouts, progression, and how it compares with full body and PPL.',
  keywords: [
    'upper lower split',
    '4 day upper lower split',
    'upper lower workout plan',
    'upper lower split vs ppl',
    'upper body lower body split',
    'upper lower split for beginners',
    'upper lower split schedule',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is an upper lower split good for beginners?',
    a: 'Yes, if you can train four days a week and have done a few months of full body training. Complete beginners usually learn the lifts faster with three full body days, but starting with upper/lower is not wrong.',
  },
  {
    q: 'Upper lower split or push pull legs: which is better?',
    a: 'Neither is better for everyone. Upper/lower trains each muscle twice in 4 days a week. Push pull legs does the same in 6 days, or once a week in 3 days. Pick the one whose number of days fits your life.',
  },
  {
    q: 'Can I do upper lower on 4 days in a row?',
    a: 'It works, because upper and lower days rest different muscles. Most people feel better with a rest day in the middle, like Monday, Tuesday, Thursday, Friday.',
  },
  {
    q: 'What is the difference between Upper A and Upper B?',
    a: 'In this plan, A days are heavier with fewer reps (about 5–8) on the main lifts, and B days use different exercises with more reps (about 8–15). Same muscles, a different kind of work.',
  },
  {
    q: 'How long should an upper lower workout take?',
    a: 'About 60–75 minutes including the warm-up. Lower days with squats and deadlifts often run a little longer because of the longer rests.',
  },
  {
    q: 'Can I add running or cardio to an upper lower split?',
    a: 'Yes. Easy cardio fits on rest days or after upper days. Keep hard runs away from the day before a lower day if you want your legs fresh for squats.',
  },
];

type Day = { key: string; half: 'upper' | 'lower'; ab: 'A' | 'B'; when: string; focus: string; rows: [string, string][] };

const UA: Day = {
  key: 'Upper A',
  half: 'upper',
  ab: 'A',
  when: 'Monday',
  focus: 'Heavier · 5–10 reps',
  rows: [
    ['Bench press', '4 × 5–8'],
    ['Barbell row', '4 × 6–10'],
    ['Overhead press', '3 × 6–10'],
    ['Lat pulldown', '3 × 8–12'],
    ['Dumbbell curl', '2 × 10–12'],
    ['Triceps pushdown', '2 × 10–12'],
  ],
};
const UB: Day = {
  key: 'Upper B',
  half: 'upper',
  ab: 'B',
  when: 'Thursday',
  focus: 'More reps · 8–15',
  rows: [
    ['Incline dumbbell press', '3 × 8–12'],
    ['Pull-up or assisted pull-up', '3 × 6–12'],
    ['Seated cable row', '3 × 10–12'],
    ['Dumbbell shoulder press', '3 × 10–12'],
    ['Cable fly or push-up', '2 × 12–15'],
    ['Lateral raise', '3 × 12–15'],
    ['Hammer curl + overhead triceps', '2 × 12 each'],
  ],
};
const LA: Day = {
  key: 'Lower A',
  half: 'lower',
  ab: 'A',
  when: 'Tuesday',
  focus: 'Heavier · 5–10 reps',
  rows: [
    ['Back squat', '4 × 5–8'],
    ['Romanian deadlift', '3 × 6–10'],
    ['Leg press', '3 × 8–12'],
    ['Lying leg curl', '3 × 10–12'],
    ['Standing calf raise', '3 × 8–12'],
    ['Plank', '3 × 30–45 s'],
  ],
};
const LB: Day = {
  key: 'Lower B',
  half: 'lower',
  ab: 'B',
  when: 'Friday',
  focus: 'More reps · 8–15',
  rows: [
    ['Deadlift (or trap-bar)', '3 × 4–6'],
    ['Bulgarian split squat', '3 × 8–10 each'],
    ['Hip thrust', '3 × 8–12'],
    ['Leg extension', '3 × 12–15'],
    ['Seated calf raise', '3 × 12–15'],
    ['Hanging knee raise', '3 × 10–15'],
  ],
};

/** Mon → Sun. Empty = rest. The order UA → LA → UB → LB never changes. */
const LAYOUTS: { name: string; note: string; days: string[] }[] = [
  { name: 'Classic', note: 'Rest on Wednesday and the weekend', days: ['UA', 'LA', '', 'UB', 'LB', '', ''] },
  { name: 'Sunday start', note: 'If Sunday is your best gym day', days: ['LA', '', 'UB', 'LB', '', '', 'UA'] },
  { name: 'Spread out', note: 'Only Friday and Saturday back to back', days: ['UA', '', 'LA', '', 'UB', 'LB', ''] },
];

const COMPARE: [string, string, string, string][] = [
  ['Days a week', '3', '4', '6 (or 3)'],
  ['Each muscle trained', '3× a week', '2× a week', '2× a week (1× on 3 days)'],
  ['Session length', '50–70 min', '60–75 min', '45–70 min'],
  ['Miss a day?', 'Nothing skipped', 'One half waits a few days', 'One muscle group waits a week'],
  ['Best for', 'Beginners, busy weeks', 'Most intermediates', 'Lifters who like training often'],
];

const STEPS = [
  { name: 'Plan four days', text: 'In RepUp’s weekly plan, name Monday “Upper A”, Tuesday “Lower A”, Thursday “Upper B” and Friday “Lower B”.' },
  { name: 'Add the exercises', text: 'Add each exercise with its sets × reps. Missing one? Create your own exercise; search understands shorthand like db or ohp.' },
  { name: 'Log at the gym', text: 'Type kg (or lb) and reps for each set and tick it. It works offline, then saves when you’re back online.' },
  { name: 'Check both halves', text: 'Progress shows a chart for every lift and your sets per muscle this week, so neither half falls behind.' },
];

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#00873a] underline decoration-[#00c853]/40 underline-offset-4 hover:decoration-[#00c853]">
      {children}
    </Link>
  );
}

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#00873a] uppercase';
const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function DayCard({ d }: { d: Day }) {
  const upper = d.half === 'upper';
  return (
    <article className="overflow-hidden rounded-3xl border border-[#e5e5e5] bg-white">
      <div className={`flex items-center justify-between gap-3 px-5 py-4 ${upper ? 'bg-[#06120b] text-white' : 'bg-[#e3fbec] text-[#0a0a0a]'}`}>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold">{d.key}</h3>
          <p className={`text-sm ${upper ? 'text-[#8dffb8]' : 'text-[#00873a]'}`}>{d.focus}</p>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${upper ? 'bg-white/10 text-white' : 'bg-white text-[#00873a]'}`}>
          {d.when}
        </span>
      </div>
      <ul className="divide-y divide-[#ededed]">
        {d.rows.map(([name, sr]) => (
          <li key={name} className="flex items-center justify-between gap-3 px-5 py-3 text-[15px]">
            <span className="min-w-0 font-medium">{name}</span>
            <span className="shrink-0 text-right font-semibold text-[#404040] tabular-nums">{sr}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function UpperLowerSplitPage() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free gym workout tracker for a 4-day upper lower split: plan your week by day, log sets, reps and kg, and see last time.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Upper lower split'),
        howToLd('How to set up a 4-day upper lower split in RepUp', STEPS),
      ]}
    >
      {/* Hero: quadrant */}
      <section className="relative overflow-hidden bg-[#06120b] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 80% 40%, rgba(31,242,122,0.22), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#8dffb8]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-white text-[#06120b] hover:bg-white/90"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#00c853]/40 bg-[#00c853]/10 px-3 py-1 text-xs font-medium text-[#c6f6d8]">
              4 days a week · each muscle twice
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              The upper lower split: <span className="text-[#8dffb8]">4 days, 4 workouts</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              Upper A, Lower A, Upper B, Lower B. Full sets and reps, three ways to lay out your week, and an honest look at whether it
              suits you better than full body or push pull legs.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-black/30 hover:bg-[#00b84f]"
              >
                Track my split free
              </Link>
              <a href="#workouts" className="rounded-xl border border-white/25 px-6 py-3.5 text-base font-semibold hover:bg-white/5">
                See the 4 workouts
              </a>
            </div>
          </div>

          <figure
            className="mx-auto w-full max-w-[400px]"
            role="img"
            aria-label="A square split in four: Upper A on Monday and Upper B on Thursday above the line, Lower A on Tuesday and Lower B on Friday below it"
          >
            <div aria-hidden className="relative grid grid-cols-2 gap-2.5">
              {[UA, UB, LA, LB].map((d) => {
                const upper = d.half === 'upper';
                return (
                  <div
                    key={d.key}
                    className={`flex aspect-square flex-col justify-between rounded-3xl p-4 sm:p-5 ${
                      upper ? 'bg-[#00c853] text-[#06120b]' : 'border border-[#00c853]/40 bg-white/5 text-white'
                    }`}
                  >
                    <span className={`text-xs font-semibold uppercase ${upper ? 'text-[#06120b]/70' : 'text-[#8dffb8]'}`}>{d.when}</span>
                    <span>
                      <span className="block text-4xl font-black tracking-tight sm:text-5xl">
                        {upper ? 'U' : 'L'}
                        <span className={upper ? 'text-[#06120b]/55' : 'text-[#8dffb8]'}>{d.ab}</span>
                      </span>
                      <span className={`mt-1 block truncate text-xs sm:text-sm ${upper ? 'text-[#06120b]/75' : 'text-white/65'}`}>
                        {upper ? 'Chest · back · arms' : 'Legs · glutes · calves'}
                      </span>
                    </span>
                  </div>
                );
              })}
              <span className="pointer-events-none absolute top-1/2 right-[-8px] left-[-8px] h-0.5 -translate-y-1/2 bg-[#8dffb8]" />
            </div>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <h2 className={kick}>Short answer: what is an upper lower split?</h2>
        <p className="text-xl leading-relaxed text-[#262626] sm:text-2xl">
          An upper lower split trains your upper body one day and your lower body the next, four days a week, for example Upper A Monday,
          Lower A Tuesday, Upper B Thursday, Lower B Friday. Every muscle gets worked twice a week. A days are heavier (about 5–8 reps on
          the main lifts), B days use more reps (8–15). It suits most people past the beginner stage who can train four days.
        </p>
      </section>

      {/* Workouts */}
      <section id="workouts" className="scroll-mt-8 border-y border-[#e5e5e5] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The plan</p>
          <h2 className={h2}>The 4 workouts, with sets and reps</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
            Rest about 2–3 minutes on the first two lifts and 1–2 minutes on the rest. Stop most sets 1–2 reps before failure.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
            <DayCard d={UA} />
            <DayCard d={UB} />
            <DayCard d={LA} />
            <DayCard d={LB} />
          </div>
          <p className="mt-6 text-sm text-[#525252]">
            Swap freely for close matches your gym has: dumbbell bench for bench press, hack squat or leg press for back squat, chest-supported
            row for barbell row.
          </p>
        </div>
      </section>

      {/* Week layouts */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Your week</p>
        <h2 className={h2}>Three ways to lay out the week</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
          Keep the order Upper A → Lower A → Upper B → Lower B. Put rest days where your life needs them.
        </p>
        <div className="mt-10 flex flex-col gap-6">
          {LAYOUTS.map((row) => (
            <div key={row.name}>
              <div className="mb-2 flex flex-wrap items-baseline gap-x-3">
                <h3 className="font-semibold">{row.name}</h3>
                <p className="text-sm text-[#737373]">{row.note}</p>
              </div>
              <ol className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {row.days.map((d, i) => (
                  <li
                    key={i}
                    className={`flex flex-col items-center gap-0.5 rounded-xl py-2.5 sm:py-3 ${
                      d.startsWith('U') ? 'bg-[#06120b] text-white' : d.startsWith('L') ? 'bg-[#00c853] text-[#06120b]' : 'border border-dashed border-[#d4d4d4] text-[#a3a3a3]'
                    }`}
                  >
                    <span className="text-[10px] font-semibold uppercase opacity-75 sm:text-xs">{DAY_LABELS[i]}</span>
                    <span className="text-sm font-bold sm:text-base">{d ? `${d[0]}${d[1]}` : '–'}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#525252]">UA = Upper A, LA = Lower A, UB = Upper B, LB = Lower B. Rest days are good for a walk or easy cardio.</p>
      </section>

      {/* Progression */}
      <section className="border-y border-[#e5e5e5] bg-[#f0fdf5]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 [&>*]:min-w-0">
          <div>
            <p className={kick}>Getting stronger</p>
            <h2 className={h2}>How to progress on an upper lower split</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
              <p>
                Use the rep range. When you hit the top of it on every set, add the smallest weight step next time: 2.5 kg on bench, row
                and overhead press, 2.5–5 kg on squat and deadlift, or the next dumbbell. Then build the reps back up.
              </p>
              <p>
                A and B days help each other: heavy work on A days builds strength, extra reps on B days add muscle. Track both, because a
                stuck A lift often moves again once the B work goes up. See <L href="/how-to-track-workout-progress">how to track workout
                progress</L>.
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-[#c6f6d8] bg-white p-6 sm:p-8 md:self-start">
            <h3 className="text-xl font-semibold">Take a lighter week when…</h3>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-[#404040]">
              <li>Your main lifts have not moved for 2–3 weeks</li>
              <li>Joints ache, or you feel tired before you start</li>
              <li>It has been about 6–10 weeks of hard training</li>
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-[#525252]">
              Keep the same exercises, cut the sets roughly in half and use a bit less weight for a week. Pain that is sharp or doesn’t
              go away: see a doctor or physiotherapist.
            </p>
          </div>
        </div>
      </section>

      {/* Compare */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Which split?</p>
        <h2 className={h2}>Upper lower vs full body vs push pull legs</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
          All three can build muscle and strength. The right one is the one that fits how many days you can really train.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e5e5e5] bg-white">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#f5f5f5] text-[#404040]">
              <tr>
                <th scope="col" className="p-4 font-semibold" />
                <th scope="col" className="p-4 font-semibold">Full body</th>
                <th scope="col" className="p-4 font-semibold text-[#00873a]">Upper / lower</th>
                <th scope="col" className="p-4 font-semibold">Push pull legs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ededed]">
              {COMPARE.map(([k, a, b, c]) => (
                <tr key={k}>
                  <th scope="row" className="p-4 font-medium">{k}</th>
                  <td className="p-4 text-[#525252]">{a}</td>
                  <td className="p-4 font-semibold text-[#00873a]">{b}</td>
                  <td className="p-4 text-[#525252]">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 grid max-w-3xl gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            Only three days free? The <L href="/full-body-workout-plan">3-day full body plan</L> trains everything each session. Want
            to lift five or six days? Build it with the <L href="/push-pull-legs-workout-planner">push pull legs planner</L>.
          </p>
          <p>
            Upper/lower gives each muscle around 9–13 hard sets a week here, a common middle range. More on that in{' '}
            <L href="/how-many-sets-per-week">how many sets per week</L>.
          </p>
        </div>
      </section>

      {/* Log it */}
      <section className="border-y border-[#e5e5e5] bg-[#06120b] text-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="week" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#8dffb8] uppercase">In RepUp</p>
            <h2 className={h2}>How to set up your upper lower split in RepUp</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/75">
              RepUp’s weekly plan is made for splits like this: one named workout per day, with sets × reps for each exercise. Free, no
              ads.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="text-sm font-bold text-[#8dffb8] tabular-nums">0{i + 1}</span>
                  <h3 className="mt-1 font-semibold">{s.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Upper lower split: questions" />
      <CtaBand title="Four days, two halves, one log." body="Free, no ads. Plan Upper A to Lower B once, then just tick your sets." />
    </LandingShell>
  );
}
