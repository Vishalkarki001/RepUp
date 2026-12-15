import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /full-body-workout-plan. Archetype "checkerboard": a white page whose hero
 * is a two-week grid (Mon–Sun × 2) where workout A and workout B squares
 * alternate, A-B-A then B-A-B, with blank rest squares between.
 * Accent: cobalt blue #2563eb (text #1d4ed8) on white, ink-black B squares.
 * Main keywords: full body workout plan, 3 day full body workout, full body
 * workout routine gym, full body split, A/B full body workout.
 */

const PATH = '/full-body-workout-plan';

export const metadata = landingMetadata({
  path: PATH,
  title: '3-Day Full Body Workout Plan (A/B Routine) | RepUp',
  description:
    'A 3-day full body workout plan for beginners and intermediates: two alternating workouts with sets and reps, a warm-up, a progression rule and a free log.',
  keywords: [
    'full body workout plan',
    '3 day full body workout',
    'full body workout routine gym',
    'full body split',
    'a b full body workout',
    'full body workout for intermediate',
    'full body workout 3 times a week',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is a 3-day full body workout enough to build muscle?',
    a: 'For most beginners and many intermediates, yes. You train every muscle about three times a week, which adds up to a good number of weekly sets. What matters most is adding reps or weight over time and eating enough protein.',
  },
  {
    q: 'Why alternate two workouts instead of doing the same one?',
    a: 'Two workouts let you train more exercises without making any one session too long. Squat and bench lead workout A, deadlift and overhead press lead B, so heavy lifts get a rest between sessions.',
  },
  {
    q: 'Can I do full body workouts on back-to-back days?',
    a: 'It is better to leave a rest day between them, like Monday, Wednesday and Friday. Your muscles and joints recover on the off days. If you must, Saturday and Sunday back to back is fine once in a while.',
  },
  {
    q: 'How long should a full body workout take?',
    a: 'About 50–70 minutes with the warm-up. If you are short on time, keep the first three exercises and cut the rest for that day.',
  },
  {
    q: 'When should I switch from full body to a split?',
    a: 'When you want to train four or more days a week, or when sessions get too long because every lift needs more sets. An upper/lower split is the usual next step.',
  },
  {
    q: 'Can I do this plan at home with dumbbells?',
    a: 'Mostly, yes. Use goblet squats, dumbbell bench press, one-arm rows, dumbbell Romanian deadlifts and dumbbell shoulder press. Pull-ups need a bar; band pull-downs are an option.',
  },
];

type Kind = 'A' | 'B' | null;
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const GRID: Kind[][] = [
  ['A', null, 'B', null, 'A', null, null],
  ['B', null, 'A', null, 'B', null, null],
];

const WORKOUTS: { key: 'A' | 'B'; lead: string; rows: [string, string][] }[] = [
  {
    key: 'A',
    lead: 'Squat + bench day',
    rows: [
      ['Back squat (or goblet squat)', '3 × 5–8'],
      ['Bench press', '3 × 6–10'],
      ['Barbell or seated cable row', '3 × 8–12'],
      ['Romanian deadlift', '2 × 8–10'],
      ['Dumbbell lateral raise', '2 × 12–15'],
      ['Plank', '3 × 30–45 s'],
    ],
  },
  {
    key: 'B',
    lead: 'Deadlift + overhead press day',
    rows: [
      ['Deadlift (or trap-bar deadlift)', '3 × 4–6'],
      ['Overhead press', '3 × 6–10'],
      ['Pull-up or lat pulldown', '3 × 8–12'],
      ['Leg press or split squat', '3 × 10–12'],
      ['Incline dumbbell press', '2 × 8–12'],
      ['Dumbbell curl + triceps pushdown', '2 × 10–15 each'],
    ],
  },
];

const LEVELS: [string, string, string][] = [
  ['Sets on the first 3 lifts', '3', '3–4'],
  ['Rest between hard sets', '1.5–2 min', '2–3 min'],
  ['How hard', 'Stop 2–3 reps before failure', 'Stop 1–2 reps before failure'],
  ['Add weight', 'Top of the range on all sets: often every 1–2 weeks', 'Same rule, but often every few weeks'],
  ['Typical time', '50–60 min', '60–75 min'],
];

const WARMUP: [string, string][] = [
  ['5 min easy cardio', 'Cycle, brisk walk or skipping, until you are a little warm.'],
  ['Moves for joints', '10 bodyweight squats, 10 arm circles each way, 10 band pull-aparts or wall slides.'],
  ['Ramp-up sets', 'First lift only: empty bar × 10, then about 50% × 5 and 75% × 3 of your working weight.'],
];

const STEPS = [
  { name: 'Create Workout A and B', text: 'In your weekly plan, add Workout A to Monday and Friday and Workout B to Wednesday, with the sets × reps above.' },
  { name: 'Swap in B-A-B weeks', text: 'Every other week you need B on Monday and Friday. Tap Wednesday in the week strip and press Start workout: any day’s plan can be started today.' },
  { name: 'Log every set', text: 'Type kg (or lb) and reps for each set and tick it done. It works offline at the gym.' },
  { name: 'Follow the target', text: 'Next time, RepUp shows what you lifted last time and suggests today’s target: one more rep, or a little more weight.' },
];

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#1d4ed8] underline decoration-[#2563eb]/40 underline-offset-4 hover:decoration-[#2563eb]">
      {children}
    </Link>
  );
}

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#1d4ed8] uppercase';

function Square({ k }: { k: Kind }) {
  if (k === 'A') return <span className="flex aspect-square items-center justify-center rounded-xl bg-[#2563eb] text-xl font-bold text-white sm:text-2xl">A</span>;
  if (k === 'B') return <span className="flex aspect-square items-center justify-center rounded-xl bg-[#0a0a0a] text-xl font-bold text-white sm:text-2xl">B</span>;
  return <span className="flex aspect-square rounded-xl border border-dashed border-[#d4d4d4] bg-white" />;
}

export default function FullBodyWorkoutPlanPage() {
  return (
    <LandingShell
      path={PATH}
      className="bg-white"
      jsonLd={[
        appLd('Free gym workout tracker for a 3-day full body plan: log sets, reps and kg, see last time and get a target for today.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Full body workout plan'),
        howToLd('How to set up a 3-day full body workout plan in RepUp', STEPS),
      ]}
    >
      {/* Hero: checkerboard */}
      <section className="relative overflow-hidden border-b border-[#e5e5e5]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(45% 55% at 85% 30%, rgba(37,99,235,0.10), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#2563eb]"
          loginClass="text-[#404040] hover:text-[#0a0a0a]"
          ctaClass="bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#2563eb]/25 bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#1d4ed8]">
              3 days a week · 2 workouts · beginner to intermediate
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              The 3-day full body workout plan: <span className="text-[#2563eb]">A, B, repeat</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#525252]">
              Two workouts you alternate on Monday, Wednesday and Friday. Every muscle, three times a week, about an hour each. Sets,
              reps, warm-up and the one rule for adding weight.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
              >
                Track this plan free
              </Link>
              <a href="#workouts" className="rounded-xl border border-[#d4d4d4] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#f5f5f5]">
                See workouts A + B
              </a>
            </div>
          </div>

          <figure
            className="mx-auto w-full max-w-[460px] rounded-3xl border border-[#e5e5e5] bg-[#fafafa] p-4 sm:p-6"
            aria-label="Two weeks: week 1 is A on Monday, B on Wednesday, A on Friday. Week 2 is B, A, B. Other days are rest."
            role="img"
          >
            <div aria-hidden className="grid grid-cols-[2.6rem_repeat(7,minmax(0,1fr))] gap-1.5 sm:grid-cols-[3.2rem_repeat(7,minmax(0,1fr))] sm:gap-2">
              <span />
              {DAYS.map((d) => (
                <span key={d} className="text-center text-[11px] font-semibold text-[#737373] uppercase sm:text-xs">
                  {d}
                </span>
              ))}
              {GRID.map((row, wi) => (
                <div key={wi} className="contents">
                  <span className="flex items-center text-[11px] font-semibold text-[#404040] sm:text-xs">Wk {wi + 1}</span>
                  {row.map((k, di) => (
                    <Square key={di} k={k} />
                  ))}
                </div>
              ))}
            </div>
            <figcaption aria-hidden className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#525252]">
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded bg-[#2563eb]" /> Workout A
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded bg-[#0a0a0a]" /> Workout B
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded border border-dashed border-[#a3a3a3]" /> Rest or walk
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <h2 className={kick}>Short answer: what is a good full body workout plan?</h2>
        <p className="text-xl leading-relaxed text-[#262626] sm:text-2xl">
          Train three non-back-to-back days, like Monday, Wednesday and Friday, alternating two workouts: A (squat, bench, row) and B
          (deadlift, overhead press, pull-up), each with a few smaller exercises. Do 2–4 sets of 5–12 reps, and when you hit the top of
          the rep range on every set, add the smallest weight step.
        </p>
      </section>

      {/* Workouts */}
      <section id="workouts" className="scroll-mt-8 border-y border-[#e5e5e5] bg-[#fafafa]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The plan</p>
          <h2 className={h2}>Full body workout A and workout B</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
            Do the exercises in this order: the big lift first while you are fresh. Week 1 is A-B-A, week 2 is B-A-B, then repeat.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
            {WORKOUTS.map((w) => (
              <article key={w.key} className="overflow-hidden rounded-3xl border border-[#e5e5e5] bg-white">
                <div className="flex items-center gap-4 border-b border-[#e5e5e5] px-6 py-5">
                  <span
                    className={`flex size-14 shrink-0 items-center justify-center rounded-2xl text-3xl font-black text-white ${
                      w.key === 'A' ? 'bg-[#2563eb]' : 'bg-[#0a0a0a]'
                    }`}
                  >
                    {w.key}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold">Workout {w.key}</h3>
                    <p className="text-sm text-[#1d4ed8]">{w.lead}</p>
                  </div>
                </div>
                <ul className="divide-y divide-[#ededed]">
                  {w.rows.map(([name, sr]) => (
                    <li key={name} className="flex items-center justify-between gap-3 px-6 py-3.5 text-[15px]">
                      <span className="min-w-0 font-medium">{name}</span>
                      <span className="shrink-0 text-right font-semibold text-[#404040] tabular-nums">{sr}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#525252]">
            No barbell free? Swap for a close match: dumbbell bench for bench press, goblet squat for back squat, leg press for split
            squat. Keep the swap for a few weeks so you can track it.
          </p>
        </div>
      </section>

      {/* Beginner vs intermediate */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Your level</p>
        <h2 className={h2}>Same plan, two settings: beginner or intermediate</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
          Beginner here means roughly your first year of steady lifting. If you have never trained before, the{' '}
          <L href="/beginner-gym-workout-plan">beginner gym plan</L> with machines is an easier first step.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e5e5e5] bg-white">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-[#f5f5f5] text-[#404040]">
              <tr>
                <th scope="col" className="p-4 font-semibold" />
                <th scope="col" className="p-4 font-semibold text-[#1d4ed8]">Beginner</th>
                <th scope="col" className="p-4 font-semibold">Intermediate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ededed]">
              {LEVELS.map(([k, b, i]) => (
                <tr key={k}>
                  <th scope="row" className="p-4 font-medium">{k}</th>
                  <td className="p-4 text-[#404040]">{b}</td>
                  <td className="p-4 text-[#404040]">{i}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Progression + warm-up */}
      <section className="border-y border-[#e5e5e5] bg-[#fafafa]">
        <div className="mx-auto grid w-full max-w-6xl gap-5 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 [&>*]:min-w-0">
          <div className="rounded-3xl bg-[#2563eb] p-6 text-white sm:p-10">
            <p className="mb-3 text-sm font-semibold tracking-wide text-white/75 uppercase">The one rule</p>
            <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">How to progress: fill the range, then add weight</h2>
            <ol className="mt-6 flex flex-col gap-4 leading-relaxed text-white/90">
              <li>
                <b className="text-white">1.</b> Pick a weight you can lift for the bottom of the range with good form (for example bench
                3 × 6 at 50 kg).
              </li>
              <li>
                <b className="text-white">2.</b> Each session, try to add a rep to some sets: 6, 6, 6 → 7, 7, 6 → 8, 8, 7…
              </li>
              <li>
                <b className="text-white">3.</b> When every set reaches the top of the range (3 × 10), add the smallest step: 2.5 kg on
                upper-body barbell lifts, 5 kg on squat and deadlift, the next dumbbell up.
              </li>
              <li>
                <b className="text-white">4.</b> Stuck for 3 sessions in a row? Drop the weight about 10% and build back up.
              </li>
            </ol>
          </div>
          <div className="rounded-3xl border border-[#e5e5e5] bg-white p-6 sm:p-10">
            <p className={kick}>Before you start</p>
            <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">10-minute warm-up</h2>
            <ol className="mt-6 flex flex-col gap-4">
              {WARMUP.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#eff6ff] text-sm font-bold text-[#1d4ed8]">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{t}</h3>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-[#525252]">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 rounded-2xl bg-[#f5f5f5] p-4 text-[15px] leading-relaxed text-[#404040]">
              Learn squat and deadlift form with light weights first, and ask a trainer to watch a set. Sharp or joint pain means stop;
              if it doesn’t go away, see a doctor or physiotherapist.
            </p>
          </div>
        </div>
      </section>

      {/* Why full body */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className={h2}>Who a 3-day full body plan suits</h2>
        <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            <b className="text-[#0a0a0a]">Good fit:</b> you can train three days a week, you want every session to count, or your
            week is unpredictable. Miss a day and nothing is skipped for the whole week, because every workout trains everything.
          </p>
          <p>
            <b className="text-[#0a0a0a]">Maybe not:</b> you want to train 4–6 days, or you enjoy long sessions on one body part. Then
            look at the <L href="/upper-lower-split">upper/lower split</L> (4 days) or the{' '}
            <L href="/push-pull-legs-workout-planner">push pull legs planner</L>.
          </p>
          <p>
            The big muscle groups get roughly 7–10 direct hard sets a week on this plan, plus some extra from the other lifts. That is a
            sensible amount for most people starting out; intermediates can add a set to the first three lifts. More on that in{' '}
            <L href="/how-many-sets-per-week">how many sets per week</L>.
          </p>
        </div>
      </section>

      {/* Log it */}
      <section className="border-y border-[#e5e5e5] bg-[#eff6ff]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="week" theme="light" className="-rotate-2" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>How to log this plan in RepUp</h2>
            <p className="mt-3 text-lg leading-relaxed text-[#525252]">
              RepUp is a free workout tracker with a weekly plan by day. Set it up once, then just open it at the gym.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.name} className="rounded-2xl border border-[#dbeafe] bg-white p-5">
                  <span className="text-sm font-bold text-[#1d4ed8] tabular-nums">0{i + 1}</span>
                  <h3 className="mt-1 font-semibold">{s.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#525252]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Full body plan: questions" />
      <CtaBand title="A, B, repeat. Log it free." body="Free, no ads. Set up both workouts in a few minutes, on your phone or laptop." />
    </LandingShell>
  );
}
