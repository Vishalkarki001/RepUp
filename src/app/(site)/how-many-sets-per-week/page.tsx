import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /how-many-sets-per-week. Archetype "range rulers": a warm paper page whose
 * hero is a stack of measuring rulers (0–25 sets), one per muscle, with the
 * common 10–20 band shaded and a dot for "your week". Tables below keep the
 * ruler feel with tick marks and range bars.
 * Accent: olive green #65a30d (text #4d7c0f) on paper #f7f7f2.
 * Main keywords: how many sets per week, sets per muscle per week, how many
 * sets per muscle group, weekly training volume, sets per week for hypertrophy.
 */

const PATH = '/how-many-sets-per-week';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How Many Sets per Week per Muscle? Simple Guide | RepUp',
  description:
    'How many sets per muscle per week to build muscle: practical ranges for beginners and up, a table for each muscle group, and how to split sets across your days.',
  keywords: [
    'how many sets per week',
    'sets per muscle per week',
    'how many sets per muscle group',
    'weekly training volume',
    'sets per week for hypertrophy',
    'how many sets to build muscle',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many sets per week should a beginner do?',
    a: 'Many coaches suggest starting around 6–10 hard sets per muscle per week. Beginners can grow well on this, and it leaves energy to learn good form. Add sets later when progress slows, not on day one.',
  },
  {
    q: 'Is 20 sets per muscle per week too much?',
    a: 'For many people, it is near the top of what they can recover from, and more is not always better. Some experienced lifters use it for a lagging muscle for a few weeks. If your lifts drop or soreness lasts for days, cut back.',
  },
  {
    q: 'Do warm-up sets count?',
    a: 'No. Count only working sets that are hard, meaning you finish within about 1–3 reps of failure. Light warm-up and ramp-up sets do not count.',
  },
  {
    q: 'Do compound lifts count for smaller muscles?',
    a: 'Partly. Rows and pulldowns work your biceps, presses work your triceps and front shoulders. A simple way: count the set fully for the main muscle, and count it as about half a set for helpers, or just keep direct arm work a bit lower.',
  },
  {
    q: 'How many sets per muscle in one workout?',
    a: 'A common guide is up to about 6–10 hard sets for one muscle in a single session. Past that, many people find the extra sets are low quality. If you need more weekly sets, add a training day instead.',
  },
  {
    q: 'Can I keep my muscle with fewer sets?',
    a: 'Often, yes, for a while. During exams, travel or a busy month, many people hold on to most of their muscle and strength with a few hard sets per muscle a week, as long as the sets stay heavy.',
  },
];

const RULERS: { m: string; you: number }[] = [
  { m: 'Chest', you: 12 },
  { m: 'Back', you: 14 },
  { m: 'Legs', you: 10 },
  { m: 'Shoulders', you: 8 },
  { m: 'Arms', you: 6 },
];
const MAX = 25;

const LEVELS: [string, string, number, number, string][] = [
  ['Beginner (first year)', '6–10', 6, 10, 'Learn form, add weight often'],
  ['Intermediate (1–3 years)', '10–15', 10, 15, 'Most people live here'],
  ['Experienced', '12–20', 12, 20, 'Only if you recover well'],
  ['Busy month (maintain)', '3–6', 3, 6, 'Keep the sets heavy'],
];

const MUSCLES: [string, string, string, string][] = [
  ['Chest', '8–10', '10–20', 'Bench press, incline press, push-up, fly'],
  ['Back', '10', '10–20', 'Rows, pulldown, pull-up'],
  ['Quads', '8–10', '10–18', 'Squat, leg press, split squat, leg extension'],
  ['Hamstrings', '6–8', '8–14', 'Romanian deadlift, leg curl'],
  ['Glutes', '4–6 direct', '6–16', 'Hip thrust, lunges (squats and RDLs help too)'],
  ['Side + rear shoulders', '6–8', '8–16', 'Lateral raise, rear-delt fly, face pull'],
  ['Biceps', '4–6 direct', '6–14', 'Curls (rows and pulldowns help too)'],
  ['Triceps', '4–6 direct', '6–14', 'Pushdown, overhead extension (presses help too)'],
  ['Calves', '6', '8–14', 'Standing and seated calf raise'],
  ['Abs / core', '4–6', '6–12', 'Plank, cable crunch, hanging knee raise'],
];

const SPLITS: [string, string, string][] = [
  ['Full body, 3 days', '3 sessions × 4 sets', 'Short chest work every session'],
  ['Upper / lower, 4 days', '2 sessions × 6 sets', 'Two upper days, 6 chest sets each'],
  ['Push pull legs, 6 days', '2 sessions × 6 sets', 'Two push days'],
  ['Bro split, 5 days', '1 session × 12 sets', 'All in one day: last sets often weak'],
];

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#4d7c0f] underline decoration-[#65a30d]/40 underline-offset-4 hover:decoration-[#65a30d]">
      {children}
    </Link>
  );
}

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#4d7c0f] uppercase';

/** A 0–25 ruler with an optional shaded band and a dot. */
function Ruler({ lo, hi, dot }: { lo: number; hi: number; dot?: number }) {
  return (
    <div className="relative h-7">
      <div className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-[#e7e5d8]" />
      <div
        className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-[#a3e635]"
        style={{ left: `${(lo / MAX) * 100}%`, width: `${((hi - lo) / MAX) * 100}%` }}
      />
      {[0, 5, 10, 15, 20, 25].map((t) => (
        <span key={t} className="absolute top-0 h-1.5 w-px bg-[#a8a29e]" style={{ left: `${(t / MAX) * 100}%` }} />
      ))}
      {dot !== undefined && (
        <span
          className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#365314] shadow"
          style={{ left: `${(dot / MAX) * 100}%` }}
        />
      )}
    </div>
  );
}

export default function HowManySetsPerWeekPage() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#f7f7f2]"
      jsonLd={[
        appLd('Free gym workout tracker that counts your hard sets per muscle every week, so you know if each muscle gets enough work.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'How many sets per week'),
      ]}
    >
      {/* Hero: range rulers */}
      <section className="relative overflow-hidden border-b border-[#e7e5d8]">
        <SiteNav
          className="relative"
          upClass="text-[#65a30d]"
          loginClass="text-[#404040] hover:text-[#0a0a0a]"
          ctaClass="bg-[#1c1917] text-white hover:bg-[#292524]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#65a30d]/30 bg-white px-3 py-1 text-xs font-medium text-[#4d7c0f]">
              Training volume, in plain English
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              How many sets per week <span className="text-[#4d7c0f]">for each muscle?</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#525252]">
              A practical range for your level, a table for every muscle group, and how to spread the sets over your gym days without
              junk volume.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
              >
                Count my sets free
              </Link>
              <a href="#by-muscle" className="rounded-xl border border-[#d6d3c4] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#fafaf5]">
                Sets by muscle
              </a>
            </div>
          </div>

          <figure
            className="mx-auto w-full max-w-[440px] rounded-3xl border border-[#e7e5d8] bg-white p-5 shadow-sm sm:p-6"
            role="img"
            aria-label="Rulers from 0 to 25 sets a week for chest, back, legs, shoulders and arms, with 10 to 20 sets shaded as a common range. Example week: chest 12, back 14, legs 10, shoulders 8, arms 6."
          >
            <div aria-hidden>
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <p className="font-semibold">Hard sets this week</p>
                <p className="flex items-center gap-1.5 text-xs text-[#737373]">
                  <span className="h-2 w-5 rounded-full bg-[#a3e635]" /> 10–20
                </p>
              </div>
              <ul className="flex flex-col gap-3">
                {RULERS.map((r) => (
                  <li key={r.m} className="grid grid-cols-[4.6rem_1fr_1.6rem] items-center gap-3 text-sm">
                    <span className="truncate text-[#525252]">{r.m}</span>
                    <Ruler lo={10} hi={20} dot={r.you} />
                    <span className="text-right font-semibold tabular-nums">{r.you}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 grid grid-cols-[4.6rem_1fr_1.6rem] gap-3 text-[10px] text-[#a8a29e] tabular-nums">
                <span />
                <span className="flex justify-between">
                  {[0, 5, 10, 15, 20, 25].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                <span />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-[#e7e5d8] bg-white p-6 sm:p-10">
          <h2 className={kick}>Short answer: how many sets per muscle per week?</h2>
          <p className="text-xl leading-relaxed text-[#262626] sm:text-2xl">
            A common range is about 10–20 hard sets per muscle per week for most people who want to build muscle. Beginners often do
            well on 6–10. Spread the sets over 2–3 sessions instead of one big day, and only add more when progress stalls and you are
            recovering well.
          </p>
        </div>
      </section>

      {/* What is a hard set */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 md:pb-20">
        <p className={kick}>First, what counts</p>
        <h2 className={h2}>What is a “hard set”?</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
          {[
            ['Close to failure', 'You finish with about 1–3 reps left in the tank. If you could do 6 more, it is a warm-up, not a hard set.'],
            ['Roughly 5–30 reps', 'Heavy fives and lighter sets of 15–20 can both count, as long as they end close to failure.'],
            ['Warm-ups don’t count', 'The empty bar and ramp-up sets prepare you. Only working sets go in the weekly count.'],
          ].map(([t, d]) => (
            <li key={t} className="rounded-2xl border border-[#e7e5d8] bg-white p-6">
              <span aria-hidden className="mb-4 flex items-end gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className={`w-px ${i === 2 ? 'h-4 bg-[#4d7c0f]' : 'h-3 bg-[#a8a29e]'}`} />
                ))}
              </span>
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* By level */}
      <section className="border-y border-[#e7e5d8] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>By experience</p>
          <h2 className={h2}>Sets per muscle per week, by level</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
            These are practical starting points many coaches use, not exact rules. People respond differently, and sleep, food and stress
            all change how much you can recover from.
          </p>
          <ul className="mt-10 flex flex-col divide-y divide-[#efede4] rounded-2xl border border-[#e7e5d8]">
            {LEVELS.map(([lvl, range, lo, hi, note]) => (
              <li key={lvl} className="grid gap-3 p-5 sm:grid-cols-[13rem_1fr_5rem] sm:items-center sm:gap-6 [&>*]:min-w-0">
                <div>
                  <p className="font-semibold">{lvl}</p>
                  <p className="text-sm text-[#737373]">{note}</p>
                </div>
                <Ruler lo={lo} hi={hi} />
                <p className="text-lg font-semibold text-[#4d7c0f] tabular-nums sm:text-right">{range}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-[#737373]">Scale: 0–25 hard sets per muscle per week.</p>
        </div>
      </section>

      {/* By muscle */}
      <section id="by-muscle" className="scroll-mt-8 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>By muscle group</p>
        <h2 className={h2}>Weekly sets for every muscle group</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
          Start in the first column. Move towards the common range over a few months if a muscle stops growing and you still recover
          well. Smaller muscles need fewer direct sets because big lifts already work them.
        </p>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#e7e5d8] bg-white">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-[#f7f7f2] text-[#404040]">
              <tr>
                <th scope="col" className="p-4 font-semibold">Muscle</th>
                <th scope="col" className="p-4 font-semibold">Start here</th>
                <th scope="col" className="p-4 font-semibold text-[#4d7c0f]">Common range</th>
                <th scope="col" className="p-4 font-semibold">Exercises that count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#efede4]">
              {MUSCLES.map(([m, start, range, ex]) => (
                <tr key={m}>
                  <th scope="row" className="p-4 font-medium">{m}</th>
                  <td className="p-4 text-[#404040] tabular-nums">{start}</td>
                  <td className="p-4 font-semibold text-[#4d7c0f] tabular-nums">{range}</td>
                  <td className="p-4 text-[#525252]">{ex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-[#737373]">Hard sets per week. General guidance for healthy adults, not medical advice.</p>
      </section>

      {/* Split across days */}
      <section className="border-y border-[#e7e5d8] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Spread it out</p>
          <h2 className={h2}>How to split your sets across the week</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#525252]">
            Say you want 12 hard sets for chest. A common guide is to keep it to about 6–10 hard sets for one muscle in one session, so
            two or three days beat one long chest day.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
            {SPLITS.map(([split, how, note], i) => (
              <div key={split} className={`rounded-2xl border p-5 ${i === 3 ? 'border-dashed border-[#d6d3c4] bg-[#fafaf5]' : 'border-[#e7e5d8] bg-[#f7f7f2]'}`}>
                <h3 className="font-semibold">{split}</h3>
                <p className={`mt-2 text-lg font-semibold tabular-nums ${i === 3 ? 'text-[#737373]' : 'text-[#4d7c0f]'}`}>{how}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-[#525252]">{note}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[17px] leading-relaxed text-[#404040]">
            Ready-made examples: the <L href="/full-body-workout-plan">3-day full body plan</L>, the{' '}
            <L href="/upper-lower-split">4-day upper lower split</L> and the <L href="/push-pull-legs-workout-planner">push pull legs planner</L>.
          </p>
        </div>
      </section>

      {/* Adjust */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Too few or too many?</p>
        <h2 className={h2}>How to know when to add or cut sets</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
          <div className="rounded-3xl border border-[#e7e5d8] bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[#4d7c0f]">Add 2 sets for that muscle if…</h3>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-[#404040]">
              <li>Its lifts haven’t gone up for 3–4 weeks</li>
              <li>You feel fresh and recover by the next session</li>
              <li>You are sleeping and eating enough protein</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-[#e7e5d8] bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold">Cut back if…</h3>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-[16px] leading-relaxed text-[#404040]">
              <li>Your weights or reps are dropping week to week</li>
              <li>Soreness lasts 3 days or more, or joints ache</li>
              <li>You dread every session or sleep badly</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-[17px] leading-relaxed text-[#404040]">
          Change one thing at a time, then give it 3–4 weeks. Pain in a joint (not normal muscle soreness) is a reason to rest it and see a
          doctor or physiotherapist, not to push through. Want to see if the change worked? Read{' '}
          <L href="/how-to-track-workout-progress">how to track workout progress</L>.
        </p>
      </section>

      {/* RepUp */}
      <section className="border-y border-[#e7e5d8] bg-[#1c1917] text-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="progress" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#bef264] uppercase">In RepUp</p>
            <h2 className={h2}>RepUp counts your weekly sets per muscle</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
              <p>
                No spreadsheet needed. Log your sets as usual (kg or lb × reps, tick when done) and RepUp’s Progress screen shows{' '}
                <b className="text-white">sets per muscle this week</b> as bars, with a marker at 10 sets so you can see which muscles are
                short.
              </p>
              <p>
                Each exercise counts for its main muscle group (chest, back, shoulders, biceps, triceps, legs, glutes, core), so a set of
                rows counts for back. Ticked working sets count; plan your week by day so the sets land where you want them.
              </p>
              <p>Free, no ads, works offline at the gym, and the same data on your phone and laptop.</p>
            </div>
            <Link
              href={SIGNUP_HREF}
              className="mt-8 inline-block rounded-xl bg-[#00c853] px-6 py-3.5 font-semibold text-[#04140a] hover:bg-[#00b84f]"
            >
              Start counting free
            </Link>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Sets per week: questions" />
      <CtaBand title="Enough sets for every muscle, counted for you." body="Free, no ads. Log your workout and see your weekly sets per muscle." />
    </LandingShell>
  );
}
