import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /how-to-track-workout-progress. Archetype "scorecard": a light page whose
 * hero is a report card of metrics, each marked Track (tick) or Ignore (cross).
 * The same track / ignore idea runs through the page, ending in a worked
 * 5-week bench example with an estimated-max column.
 * Accent: teal #0d9488 (text #0f766e) on white / mint-grey #f0fdfa.
 * Main keywords: how to track workout progress, how to track gym progress,
 * track strength progress, workout progress tracker, measure gym progress.
 */

const PATH = '/how-to-track-workout-progress';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How to Track Workout Progress at the Gym | RepUp',
  description:
    'How to track gym progress the simple way: log weight × reps per set, beat last time, watch your estimated max and weekly sets, and what to stop worrying about.',
  keywords: [
    'how to track workout progress',
    'how to track gym progress',
    'track strength progress',
    'workout progress tracker',
    'how to measure gym progress',
    'gym progress tracking app',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'What is the best way to track workout progress?',
    a: 'Write down the weight and reps of every working set, for every exercise, every session. Then compare each exercise with the last time you did it. If the weight or reps slowly go up over weeks, you are making progress.',
  },
  {
    q: 'How do I know if I am getting stronger if the weight is the same?',
    a: 'Look at reps and at your estimated max. 50 kg × 10 is stronger than 50 kg × 8. And 52.5 kg × 8 is about as strong as 50 kg × 10. An estimated max puts both on one number, so the trend still shows.',
  },
  {
    q: 'How often should I weigh myself when I train?',
    a: 'Once or a few times a week, same time, same conditions (for example morning, after the toilet, before food). Look at the weekly average, not single days. Daily weight jumps up and down with water and salt.',
  },
  {
    q: 'Is muscle soreness a sign of progress?',
    a: 'Not really. Soreness mostly shows you did something new or more than usual. You can grow and get stronger without being sore. Use the numbers in your log instead.',
  },
  {
    q: 'How long before I see progress at the gym?',
    a: 'In your log, often within a few weeks: beginners can add reps or weight most weeks. In the mirror or on the scale it usually takes longer, often a couple of months. That is why logging numbers helps you stay motivated.',
  },
  {
    q: 'Should I track workouts on paper or in an app?',
    a: 'Both work if you are consistent. An app saves you flipping pages: it shows last time next to today, draws the charts and adds up weekly sets for you. RepUp does this free, and works offline at the gym.',
  },
];

const CARD: [string, boolean][] = [
  ['Weight × reps, every set', true],
  ['Last time vs today', true],
  ['Estimated max trend', true],
  ['Weekly sets per muscle', true],
  ['Body weight, weekly average', true],
  ['Daily scale jumps', false],
  ['How sore you feel', false],
  ['Someone else’s numbers', false],
];

const TRACK: { n: string; t: string; why: string; how: string }[] = [
  {
    n: '1',
    t: 'Weight × reps for every working set',
    why: 'This is the raw data everything else comes from. “Bench 60 kg × 8, 8, 7” beats “bench, felt good”.',
    how: 'Every set, right after you finish it.',
  },
  {
    n: '2',
    t: 'Per exercise, not per day',
    why: 'Progress lives in one exercise over time: your squat this month vs last month. Days get shuffled; exercises stay.',
    how: 'Use the same exercise name every time.',
  },
  {
    n: '3',
    t: 'Last time vs today',
    why: 'The one question that matters each session: can I beat last time by one rep or a small weight step?',
    how: 'Look before your first set.',
  },
  {
    n: '4',
    t: 'Estimated max (1RM) trend',
    why: 'Turns any weight × reps into one number, so 52.5 × 8 and 50 × 10 can be compared. A rising line = getting stronger.',
    how: 'Check every 2–4 weeks.',
  },
  {
    n: '5',
    t: 'Hard sets per muscle per week',
    why: 'Too few sets and progress can stall; far too many and you may not recover. Counting keeps it honest.',
    how: 'Glance at it once a week.',
  },
  {
    n: '6',
    t: 'Body weight',
    why: 'Tells you if your food matches your goal: slowly up for muscle gain, slowly down for fat loss.',
    how: '1–3 times a week, look at the average.',
  },
];

const EXAMPLE: [string, string, string, string][] = [
  ['Week 1', '50 × 10, 10, 9', '≈ 67 kg', 'Starting point'],
  ['Week 2', '50 × 10, 10, 10', '≈ 67 kg', 'Top of the range on every set: add weight'],
  ['Week 3', '52.5 × 8, 8, 7', '≈ 67 kg', 'Fewer reps with more weight: normal, not a drop'],
  ['Week 4', '52.5 × 9, 9, 8', '≈ 68 kg', 'Reps coming back'],
  ['Week 5', '52.5 × 10, 10, 9', '≈ 70 kg', 'Stronger than week 1 by about 3 kg'],
];

const IGNORE: [string, string][] = [
  ['Daily scale jumps', 'A kilo up or down in a day is mostly water, salt and food in your stomach. Watch the weekly average.'],
  ['Soreness and sweat', 'Being sore or drenched doesn’t mean the session worked better. The log tells you that.'],
  ['One bad day', 'Poor sleep, a long workday or a fast can knock a few reps off. Judge trends over 3–4 weeks.'],
  ['Other people’s lifts', 'Your only fair comparison is you, last month. Gym mirrors and reels show someone else’s years.'],
];

const STEPS = [
  { name: 'Plan your week', text: 'Add your gym days to RepUp’s weekly plan with sets × reps for each exercise.' },
  { name: 'Log every set', text: 'Type kg (or lb) and reps for each set and tick it. It works offline at the gym.' },
  { name: 'Beat last time', text: 'Each exercise shows what you lifted last time and suggests today’s target.' },
  { name: 'Check the trends', text: 'Progress shows a chart per exercise (including an estimated max), sets per muscle this week, and your body-weight log.' },
];

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#0f766e] underline decoration-[#0d9488]/40 underline-offset-4 hover:decoration-[#0d9488]">
      {children}
    </Link>
  );
}

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#0f766e] uppercase';

export default function HowToTrackWorkoutProgressPage() {
  return (
    <LandingShell
      path={PATH}
      className="bg-white"
      jsonLd={[
        appLd('Free workout tracker that shows last time next to today, charts each exercise with an estimated max, counts weekly sets per muscle and logs body weight.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'How to track workout progress'),
        howToLd(
          'How to track workout progress',
          TRACK.map((t) => ({ name: t.t, text: `${t.why} ${t.how}` })),
        ),
      ]}
    >
      {/* Hero: scorecard */}
      <section className="relative overflow-hidden border-b border-[#e5e5e5] bg-[#f0fdfa]">
        <SiteNav
          className="relative"
          upClass="text-[#0d9488]"
          loginClass="text-[#404040] hover:text-[#0a0a0a]"
          ctaClass="bg-[#06120b] text-white hover:bg-[#0f2418]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.15fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#0d9488]/30 bg-white px-3 py-1 text-xs font-medium text-[#0f766e]">
              Gym progress, made simple
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              How to track workout progress <span className="text-[#0d9488]">(and what to ignore)</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#525252]">
              A few numbers tell you if your training is working. Most of the rest is noise. Here is what to write down, how often to look,
              and how to read it.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
              >
                Track my progress free
              </Link>
              <a
                href="#what-to-track"
                className="rounded-xl border border-[#99f6e4] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#ccfbf1]"
              >
                What to track
              </a>
            </div>
          </div>

          <div
            className="mx-auto w-full max-w-[400px] rounded-3xl border border-[#d4d4d4] bg-white p-5 shadow-xl shadow-[#0d9488]/10 sm:p-6"
            role="img"
            aria-label="A gym progress scorecard. Track: weight and reps every set, last time vs today, estimated max trend, weekly sets per muscle, body weight weekly average. Ignore: daily scale jumps, how sore you feel, someone else’s numbers."
          >
            <div aria-hidden>
              <div className="flex items-baseline justify-between border-b-2 border-[#0a0a0a] pb-3">
                <p className="text-lg font-semibold">Progress scorecard</p>
                <p className="text-xs font-medium text-[#737373]">Track / Ignore</p>
              </div>
              <ul className="divide-y divide-[#ededed]">
                {CARD.map(([t, ok]) => (
                  <li key={t} className="flex items-center justify-between gap-3 py-2.5">
                    <span className={`min-w-0 truncate text-[15px] ${ok ? 'font-medium' : 'text-[#a3a3a3] line-through decoration-[#d4d4d4]'}`}>
                      {t}
                    </span>
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        ok ? 'bg-[#0d9488] text-white' : 'border border-[#e5e5e5] text-[#a3a3a3]'
                      }`}
                    >
                      {ok ? '✓' : '✕'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <div className="border-l-4 border-[#0d9488] pl-5 sm:pl-8">
          <h2 className={kick}>Short answer: how do you track gym progress?</h2>
          <p className="text-xl leading-relaxed text-[#262626] sm:text-2xl">
            Log the weight and reps of every working set, for each exercise, and try to beat last time by one rep or a small weight
            step. Every few weeks, check the trend in your estimated max, how many hard sets each muscle gets per week, and your weekly
            average body weight. If those move the right way, you are progressing, whatever the mirror says today.
          </p>
        </div>
      </section>

      {/* What to track */}
      <section id="what-to-track" className="scroll-mt-8 border-y border-[#e5e5e5] bg-[#fafafa]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Track these</p>
          <h2 className={h2}>The 6 things worth tracking</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {TRACK.map((t) => (
              <li key={t.n} className="flex flex-col rounded-2xl border border-[#e5e5e5] bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0d9488] text-sm font-bold text-white">✓</span>
                  <h3 className="min-w-0 text-lg font-semibold text-balance">{t.t}</h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#525252]">{t.why}</p>
                <p className="mt-auto pt-4 text-sm font-medium text-[#0f766e]">When: {t.how}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
            Not sure what your estimated max is? Try the <L href="/one-rep-max-calculator">1 rep max calculator</L>. Wondering how many
            sets is enough? See <L href="/how-many-sets-per-week">how many sets per week</L>.
          </p>
        </div>
      </section>

      {/* Worked example */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Read your log</p>
        <h2 className={h2}>A worked example: 5 weeks of bench press</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
          Plan: 3 sets of 8–10 reps. When every set hits 10, add 2.5 kg. Look at week 3: the top set dropped to 8 reps, but the
          estimated max barely moved. That is not going backwards.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e5e5e5] bg-white">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-[#f0fdfa] text-[#134e4a]">
              <tr>
                <th scope="col" className="p-4 font-semibold">Week</th>
                <th scope="col" className="p-4 font-semibold">Sets (kg × reps)</th>
                <th scope="col" className="p-4 font-semibold text-[#0f766e]">Est. max</th>
                <th scope="col" className="p-4 font-semibold">What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ededed]">
              {EXAMPLE.map(([w, sets, max, note]) => (
                <tr key={w}>
                  <th scope="row" className="p-4 font-medium">{w}</th>
                  <td className="p-4 text-[#404040] tabular-nums">{sets}</td>
                  <td className="p-4 font-semibold text-[#0f766e] tabular-nums">{max}</td>
                  <td className="p-4 text-[#525252]">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#737373]">Estimated max from the best set, using the Epley formula (weight × (1 + reps ÷ 30)), rounded.</p>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
          The habit behind this table is <L href="/progressive-overload-tracker">progressive overload</L>: small steps up, written down so
          you know which step is next.
        </p>
      </section>

      {/* Ignore */}
      <section className="border-y border-[#e5e5e5] bg-[#fafafa]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Stop worrying about</p>
          <h2 className={h2}>What not to obsess over</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 [&>*]:min-w-0">
            {IGNORE.map(([t, d]) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-[#e5e5e5] bg-white p-6">
                <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#e5e5e5] text-sm font-bold text-[#a3a3a3]">
                  ✕
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{t}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#525252]">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How often */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>A simple routine</p>
        <h2 className={h2}>How often to look at what</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
          {[
            ['Every session', 'Last time vs today for each exercise. Aim for one more rep or a small weight step on at least one set.'],
            ['Every week', 'Hard sets per muscle, and your average body weight. Did you train every muscle you planned to?'],
            ['Every month', 'The estimated max chart for your main lifts. Flat for 3–4 weeks? Time to change something.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border-t-4 border-[#0d9488] bg-[#f0fdfa] p-6">
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#404040]">{d}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
          Stuck on a lift? Usual fixes are more sleep and protein, a few more sets, smaller weight jumps, or a lighter week. The guide on{' '}
          <L href="/how-to-increase-bench-press">how to increase your bench press</L> walks through them step by step.
        </p>
      </section>

      {/* RepUp */}
      <section className="border-y border-[#e5e5e5] bg-[#06120b] text-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="progress" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#5eead4] uppercase">In RepUp</p>
            <h2 className={h2}>How RepUp tracks your progress for you</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/75">
              You type kg and reps. RepUp does the adding up, free and without ads, on your phone and laptop.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.name} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <span className="text-sm font-bold text-[#5eead4] tabular-nums">0{i + 1}</span>
                  <h3 className="mt-1 font-semibold">{s.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 leading-relaxed text-white/75">
              Prefer a plain list of every session?{' '}
              <Link href="/workout-log" className="font-medium text-[#5eead4] underline decoration-[#5eead4]/50 underline-offset-4">
                See the workout log
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Tracking progress: questions" />
      <CtaBand title="Know what to beat, every set." body="Free, no ads. Last time, today’s target and your charts in one place." />
    </LandingShell>
  );
}
