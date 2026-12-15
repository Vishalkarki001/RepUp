import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /how-to-increase-running-stamina. Archetype "battery charge": a night-navy
 * page whose hero is one wide battery of six cells (weeks 1–6) charging up,
 * each cell showing that week's longest run in minutes. Accent: charge green
 * #4ade80 on navy #0b1120 (small text on light #166534); light FAQ band at
 * the end.
 * Main keywords: how to increase running stamina, how to run longer without
 * getting tired, running stamina tips, improve running endurance, how to
 * breathe while running.
 */

const PATH = '/how-to-increase-running-stamina';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How to Increase Running Stamina: 6-Week Plan | RepUp',
  description:
    'How to run longer without getting tired: run slower, add time slowly, one longer run a week, better breathing, easy intervals and a simple 6-week stamina plan.',
  keywords: [
    'how to increase running stamina',
    'how to run longer without getting tired',
    'running stamina tips',
    'improve running endurance',
    'how to breathe while running',
    'running stamina plan',
    'stamina badhane ke liye running',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How can I run longer without getting tired?',
    a: 'Slow down first. Most people who tire quickly are running too fast for their current fitness. Run at a pace where you can talk, add a few minutes each week, and make one run a week a little longer than the others.',
  },
  {
    q: 'How long does it take to build running stamina?',
    a: 'Many people notice runs feeling easier within 3–6 weeks of running three or four times a week. Bigger changes take months of steady running. Sleep, food, heat and stress all affect how fast it comes.',
  },
  {
    q: 'Should I breathe through my nose or mouth when running?',
    a: 'Both is fine. On easy runs you may be able to breathe mostly through your nose; as you speed up, breathing through the mouth too is normal. If you are gasping, the pace is too fast for now, so slow down until your breathing is calm again.',
  },
  {
    q: 'Is the 10% rule real?',
    a: 'It is a rough guideline, not a law: add no more than about 10% to your weekly running time or distance at a time. Some weeks you can add a little more, some weeks you should add nothing. An easier week every 3–4 weeks also helps.',
  },
  {
    q: 'Do intervals build stamina?',
    a: 'Yes, short faster bits mixed into a run can help, but they are the small part. Most of your stamina comes from easy running. One session a week with short pick-ups is enough for most beginners.',
  },
  {
    q: 'Why do I get tired so fast even though I run often?',
    a: 'Common reasons are running too fast every time, poor sleep, not eating enough carbohydrate, not drinking enough water, and running in heat. If you are unusually tired all the time, see a doctor: low iron or other health issues can be a cause.',
  },
];

/** [week, easy runs, longer run (min), extra inside one easy run, total min] */
const PLAN: [number, string, number, string, number][] = [
  [1, '2 × 20 min', 25, 'Nothing extra. Just easy.', 65],
  [2, '2 × 20 min', 28, '4 × 20 s strides at the end of one run', 68],
  [3, '2 × 22 min', 30, '6 × 1 min steady, 1 min easy', 74],
  [4, '2 × 20 min', 25, 'Easier week. Strides only.', 65],
  [5, '22 + 23 min', 34, '5 × 2 min steady, 1 min easy', 79],
  [6, '2 × 25 min', 38, '6 × 30 s quicker, 90 s easy', 88],
];

const RULES: { t: string; b: ReactNode }[] = [
  {
    t: 'Run slower than you think',
    b: 'Most of your running should be at a talking pace. It feels too easy, but it is what builds the engine. Fast running every day just makes you tired.',
  },
  {
    t: 'Add time slowly',
    b: 'Add a few minutes a week. A common guideline is no more than about 10% more total running than last week. Listen to your body over the maths.',
  },
  {
    t: 'One longer run a week',
    b: 'Make one run each week a bit longer than the rest, at the same easy pace. This is the run that teaches your body to keep going.',
  },
  {
    t: 'Walk breaks are allowed',
    b: 'If you need to, walk for a minute and carry on. Covering the time with a few walk breaks beats stopping early.',
  },
  {
    t: 'Rest and easier weeks',
    b: 'Take at least one or two rest days a week and an easier week every 3–4 weeks. Your body gets fitter while it recovers.',
  },
];

const FUEL: [string, string][] = [
  ['Sleep', 'Aim for 7–9 hours. A short night makes the same run feel much harder, and recovery happens while you sleep.'],
  ['Carbohydrate', 'Rice, roti, poha, oats, fruit: carbs are your main running fuel. Very low-carb eating can make runs feel flat.'],
  ['A light pre-run snack', 'A banana, a few dates or a slice of toast 30–60 minutes before an early run can help. Skip heavy, oily food before running.'],
  ['Water and salt', 'Drink through the day, not just at the run. In Indian heat and humidity you sweat a lot; on long or very sweaty runs, an ORS or electrolyte drink can help.'],
  ['Protein', 'Dal, eggs, paneer, curd, chicken or soy help your muscles recover between runs.'],
  ['Beat the heat', 'Run early morning or after sunset in summer. Heat makes your heart work harder, so expect to run slower.'],
];

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#4ade80] uppercase';

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#86efac] underline decoration-[#86efac]/50 underline-offset-4 hover:decoration-[#86efac]">
      {children}
    </Link>
  );
}

function Battery() {
  return (
    <figure
      className="w-full"
      role="img"
      aria-label="A battery of six cells, one per week, charging up. Longest run each week: 25, 28, 30, 25, 34 and 38 minutes."
    >
      <div aria-hidden className="flex items-center">
        <div className="grid min-w-0 flex-1 grid-cols-6 gap-1.5 rounded-2xl border-[3px] border-white/80 p-1.5 sm:gap-2 sm:rounded-3xl sm:border-4 sm:p-2">
          {PLAN.map(([w, , long]) => {
            const easy = w === 4;
            const fill = easy ? 0.2 : [0.24, 0.34, 0.44, 0, 0.6, 1][w - 1];
            const full = fill === 1;
            return (
              <div
                key={w}
                className="flex h-28 min-w-0 flex-col items-center justify-end rounded-lg pb-2 sm:h-40 sm:rounded-xl sm:pb-3"
                style={{
                  background: `rgba(74,222,128,${fill})`,
                  outline: easy ? '1px dashed rgba(255,255,255,0.4)' : undefined,
                }}
              >
                <span className={`text-lg font-bold tabular-nums sm:text-3xl ${full ? 'text-[#052e16]' : 'text-white'}`}>{long}</span>
                <span className={`text-[9px] font-semibold sm:text-xs ${full ? 'text-[#052e16]/75' : 'text-white/75'}`}>min</span>
              </div>
            );
          })}
        </div>
        <div className="h-10 w-2 shrink-0 rounded-r-md bg-white/80 sm:h-14 sm:w-3" />
      </div>
      <div aria-hidden className="mt-2 grid grid-cols-6 gap-1.5 pr-4 pl-2 text-center text-[10px] font-semibold text-white/60 sm:gap-2 sm:pr-6 sm:pl-3 sm:text-xs">
        {PLAN.map(([w]) => (
          <span key={w}>W{w}</span>
        ))}
      </div>
      <figcaption className="mt-4 text-sm text-white/60">
        Longest run each week, in minutes. Week 4 is an easier week on purpose.
      </figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#0b1120] text-white"
      jsonLd={[
        appLd('Free running tracker: see weekly km, your longest run, best pace and a pace chart as your stamina grows. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'How to increase running stamina'),
      ]}
    >
      {/* Hero: battery */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 50% at 70% 75%, rgba(74,222,128,0.14), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#4ade80]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-[#4ade80] text-[#052e16] hover:bg-[#86efac]"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pt-8 pb-16 sm:px-6 md:pt-14 md:pb-24">
          <div className="flex max-w-3xl flex-col gap-6">
            <p className="w-fit rounded-full border border-[#4ade80]/40 bg-[#4ade80]/10 px-3 py-1 text-xs font-medium text-[#86efac]">
              Run longer · get tired later
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.4rem]">
              How to increase running stamina: <span className="text-[#4ade80]">charge it slowly</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/75">
              Stamina is not built by running hard every day. It is built by easy runs, a little more time each week and one longer
              run. Here is how, with a 6-week plan you can start this week.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-black/30 hover:bg-[#00b84f]"
              >
                Track my runs free
              </Link>
              <a href="#plan" className="rounded-xl border border-[#4ade80]/50 px-6 py-3.5 text-base font-semibold hover:bg-[#4ade80]/10">
                See the 6 weeks
              </a>
            </div>
          </div>
          <Battery />
        </div>
      </section>

      {/* Short answer */}
      <section className="border-y border-white/10 bg-[#111a2e]">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
          <h2 className={kick}>Short answer: how do I build running stamina?</h2>
          <p className="text-xl leading-relaxed sm:text-2xl">
            Run slower, so you can talk. Run three or four times a week and add only a few minutes each week (roughly 10% at most).
            Make one run a week longer than the rest, add a short session of quicker bits, and give your body sleep, food and
            water to recover. Most people feel a difference in a few weeks.
          </p>
        </div>
      </section>

      {/* Why tired */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Why you get tired</p>
        <h2 className={h2}>Four common reasons runs run out early</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Starting too fast', 'The first few minutes feel fine, then you are out of breath and have to stop.'],
            ['Too little base', 'If you only run once a week, or stop for weeks at a time, stamina does not get a chance to build.'],
            ['Tense, quick breathing', 'Shallow, gasping breaths usually mean the pace is too high, not that your lungs are weak.'],
            ['Low fuel, poor sleep', 'Running on an empty stomach, little water or a short night makes everything harder.'],
          ].map(([t, b], i) => (
            <li key={t} className="rounded-2xl border border-white/10 bg-[#131c31] p-6">
              <span className="text-sm font-bold text-[#4ade80] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-semibold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{b}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Rules */}
      <section className="border-y border-white/10 bg-[#111a2e]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>What works</p>
          <h2 className={h2}>5 rules to run longer without getting tired</h2>
          <ol className="mt-10 flex flex-col divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#0b1120]">
            {RULES.map((r, i) => (
              <li key={r.t} className="grid gap-2 p-6 sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6 [&>*]:min-w-0">
                <span className="text-3xl font-bold text-[#4ade80] tabular-nums">{i + 1}</span>
                <h3 className="text-lg font-semibold">{r.t}</h3>
                <p className="text-[15px] leading-relaxed text-white/70">{r.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Breathing + intervals */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 [&>*]:min-w-0">
          <div>
            <p className={kick}>Breathing</p>
            <h2 className={h2}>How to breathe while running</h2>
            <ul className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
              <li>
                <b className="text-white">Use nose and mouth.</b> There is no single right way. Breathe in whatever way feels
                relaxed.
              </li>
              <li>
                <b className="text-white">Breathe from your belly.</b> Let your stomach move out as you breathe in, and keep your
                shoulders loose and low.
              </li>
              <li>
                <b className="text-white">Try a rhythm.</b> Some runners like breathing in for 3 steps and out for 3 on easy runs. If
                it helps you relax, use it; if not, skip it.
              </li>
              <li>
                <b className="text-white">Gasping means slow down.</b> If you cannot calm your breathing, the pace is too fast. Slow
                down or walk for a minute.
              </li>
              <li>
                <b className="text-white">Side stitch?</b> Slow down, breathe out fully and press gently on the spot. Avoid a big meal
                just before running.
              </li>
            </ul>
          </div>
          <div>
            <p className={kick}>A little speed</p>
            <h2 className={h2}>Short intervals, once a week</h2>
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">
              Once you can run 20–25 minutes, short quicker bits help your body handle a higher effort. Keep them to one run a
              week, inside an easy run. Examples from the plan:
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                ['Strides', '4–6 × 20 s quicker running, walk back to recover'],
                ['Steady minutes', '5–6 × 1–2 min at a “steady, few words” pace, 1 min easy'],
                ['30 s pick-ups', '6 × 30 s quicker, 90 s easy jog'],
              ].map(([t, b]) => (
                <li key={t} className="rounded-2xl border border-[#4ade80]/25 bg-[#4ade80]/[0.06] p-4">
                  <p className="font-semibold text-[#86efac]">{t}</p>
                  <p className="mt-0.5 text-[15px] text-white/75">{b}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[17px] leading-relaxed text-white/75">
              Ready for more? See the full list of <L href="/interval-running-workouts">interval running workouts</L>.
            </p>
          </div>
        </div>
      </section>

      {/* Plan */}
      <section id="plan" className="scroll-mt-8 border-y border-white/10 bg-[#111a2e]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The plan</p>
          <h2 className={h2}>6-week running stamina plan</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
            For people who can already jog about 15–20 minutes, even with a walk break or two. Three runs a week, all at a talking
            pace except the “extra” bits. Repeat any week that feels hard. New to running? Begin with{' '}
            <L href="/how-to-start-running">how to start running</L>.
          </p>
          <figure className="mt-10 flex flex-col gap-2">
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0b1120]">
              <table className="w-full text-left text-[15px]" style={{ minWidth: 640 }}>
                <thead className="bg-white/5 text-white/80">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Week</th>
                    <th scope="col" className="p-4 font-semibold">2 easy runs</th>
                    <th scope="col" className="p-4 font-semibold text-[#4ade80]">Longer run</th>
                    <th scope="col" className="p-4 font-semibold">Extra (inside one easy run)</th>
                    <th scope="col" className="p-4 font-semibold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {PLAN.map(([w, easy, long, extra, total]) => (
                    <tr key={w} className={w === 4 ? 'bg-white/[0.03]' : undefined}>
                      <th scope="row" className="p-4 font-semibold">
                        Week {w}
                      </th>
                      <td className="p-4 text-white/75 tabular-nums">{easy}</td>
                      <td className="p-4 font-semibold text-[#4ade80] tabular-nums">{long} min</td>
                      <td className="p-4 text-white/75">{extra}</td>
                      <td className="p-4 text-white/75 tabular-nums">~{total} min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="text-sm text-white/55">
              A general guide, not a medical programme. Add a 5-minute walk before and after each run. Rest or walk on other days.
            </figcaption>
          </figure>
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-white/75">
            After week 6 you should be close to running 40 minutes. From there, a{' '}
            <L href="/10k-training-plan">10K training plan</L> is a natural next goal.
          </p>
        </div>
      </section>

      {/* Fuel */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Recharge</p>
        <h2 className={h2}>Sleep, food and water: the other half of stamina</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FUEL.map(([t, b]) => (
            <li key={t} className="rounded-2xl border border-white/10 bg-[#131c31] p-6">
              <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#4ade80]" />
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{b}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-white/60">
          Always tired, breathless on small efforts, or dizzy? Do not just push harder. See a doctor: low iron, thyroid problems
          and other health issues can all sap stamina. Running in a hot city? Read{' '}
          <L href="/running-in-hot-weather">running in hot weather</L>.
        </p>
      </section>

      {/* RepUp */}
      <section className="border-t border-white/10 bg-[#111a2e]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="run-summary" className="rotate-2" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>How to track your stamina in RepUp</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/75">
              RepUp is a free running and gym tracker with no ads. It does not have this plan inside the app; follow the table above
              and RepUp shows whether it is working.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                ['Longest run', 'Watch it climb in Progress, week after week.'],
                ['Weekly km', 'Check you are adding a little, not a lot.'],
                ['Splits for every km', 'See if you started too fast: a slow last km after a quick first one is a clue.'],
                ['Pace chart', 'Over weeks, the same easy effort usually gets a bit quicker.'],
              ].map(([t, b]) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#4ade80] text-[11px] font-bold text-[#052e16]">
                    ✓
                  </span>
                  <p className="min-w-0 text-[15px] leading-relaxed text-white/75">
                    <b className="text-white">{t}.</b> {b}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl border border-white/10 bg-[#0b1120] p-4 text-[15px] leading-relaxed text-white/70">
              <b className="text-white">Keep the screen on.</b> RepUp is a web app: tracking needs the screen on and RepUp open, with
              the phone in your hand or an armband. It has no heart rate, so use the talk test for effort.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#f8fafc] pt-4 text-[#0a0a0a]">
        <FaqSection faqs={FAQS} title="Running stamina: questions" />
        <CtaBand
          title="Easy runs today, longer runs in six weeks."
          body="Log every run free in RepUp and watch your longest run grow. No ads."
          cta="Track my runs free"
        />
      </div>
    </LandingShell>
  );
}
