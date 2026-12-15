import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /10000-steps-a-day. Archetype "odometer": a pale-sky page whose hero is a
 * mechanical counter, 10,000 steps rolling over into ≈ 7.5 km, in dark digit
 * wheels. A "day that adds up" list with a running total bar shows how an
 * ordinary Indian day reaches 10,000. Accent: ocean blue #0284c7 (small text
 * #075985, ink #082f49).
 * Main keywords: 10000 steps a day, 10000 steps in km, how many km is 10000
 * steps, 10000 steps calories, how long to walk 10000 steps, benefits of
 * walking 10000 steps.
 */

const PATH = '/10000-steps-a-day';

export const metadata = landingMetadata({
  path: PATH,
  title: '10,000 Steps a Day: How Many Km and Is It Enough? | RepUp',
  description:
    '10,000 steps is about 7–8 km for most adults. See km by height, time and calories, whether 10k is a magic number, and easy ways to reach it in an Indian day.',
  keywords: [
    '10000 steps a day',
    '10000 steps in km',
    'how many km is 10000 steps',
    '10000 steps calories',
    'how long to walk 10000 steps',
    'benefits of walking 10000 steps',
    '10000 steps a day weight loss',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many km is 10,000 steps?',
    a: 'About 7–8 km for most adults, because a typical walking step is about 0.7–0.8 m long. Shorter people with a shorter stride may cover closer to 6–7 km; taller people up to about 8 km.',
  },
  {
    q: 'How long does it take to walk 10,000 steps?',
    a: 'Roughly 1½ to 1¾ hours of walking in total. At a normal pace of about 100 steps a minute it takes about 100 minutes; at a brisk 115–120 steps a minute, about 85 minutes. Most people spread it across the day.',
  },
  {
    q: 'How many calories does 10,000 steps burn?',
    a: 'A rough rule is about 0.5 kcal per kg of body weight per km walked. So 10,000 steps (about 7 km) is very roughly 210 kcal for a 60 kg person and 280 kcal for 80 kg. Speed, slope and your body change the real number.',
  },
  {
    q: 'Is 10,000 steps a day enough to lose weight?',
    a: 'It helps, but food matters more. Walking 10,000 steps uses a few hundred kcal, which is easy to eat back with a snack or two. Combine daily walking with a small calorie deficit from food for steady weight loss.',
  },
  {
    q: 'Do I need exactly 10,000 steps?',
    a: 'No. The number is a handy round goal, not a medical rule. Research generally links more daily steps with better health, and many benefits show up below 10,000 too. If you walk 3,000 a day now, 5,000–6,000 is a great next step.',
  },
  {
    q: 'Does RepUp count my steps all day?',
    a: 'No. RepUp counts steps only during a walk or run you start. It uses your phone’s motion sensor when one is available; otherwise it estimates steps from distance and shows them with a ~. The screen must stay on with RepUp open while tracking.',
  },
];

/** [height cm, stride m, km for 10,000 steps]. Stride ≈ 0.415 × height, a common rough rule. */
const STRIDE: [number, string, string][] = [
  [150, '0.62', '6.2'],
  [160, '0.66', '6.6'],
  [170, '0.71', '7.1'],
  [180, '0.75', '7.5'],
  [190, '0.79', '7.9'],
];

/** [body weight kg, kcal for ~7 km] at ~0.5 kcal per kg per km. */
const KCAL: [number, number][] = [
  [50, 175],
  [60, 210],
  [70, 245],
  [80, 280],
  [90, 315],
];

/** A normal day that adds up: [time, what, steps]. */
const DAY: [string, string, number][] = [
  ['6:30 am', 'Morning walk in the park or around the colony, 25 min', 2700],
  ['9:00 am', 'Walk to the bus stop or metro; get off one stop early', 1500],
  ['All day', 'Stairs instead of the lift, walking to a colleague instead of calling', 800],
  ['1:30 pm', '10-minute walk after lunch', 1000],
  ['6:30 pm', 'Walk to the sabzi market or shop instead of taking the scooter', 1500],
  ['9:00 pm', 'Easy walk after dinner, 15 min', 1500],
  ['Around', 'Normal moving at home and work', 1000],
];

/** Running total after each stop of the day. */
const DAY_TOTALS = DAY.map((_, i) => DAY.slice(0, i + 1).reduce((sum, d) => sum + d[2], 0));

const ink = 'text-[#082f49]';
const ocean = 'text-[#075985]';
const h2 = `text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${ink}`;
const kick = `mb-3 text-sm font-semibold tracking-wide uppercase ${ocean}`;

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#0369a1] underline decoration-[#0284c7]/40 underline-offset-4 hover:decoration-[#0284c7]">
      {children}
    </Link>
  );
}

/** Mechanical counter: one dark wheel per character. */
function Wheels({ text, unit, accent }: { text: string; unit: string; accent?: boolean }) {
  return (
    <div className="flex items-end gap-2">
      <div className="flex items-end gap-1 sm:gap-1.5">
        {text.split('').map((ch, i) =>
          /\d/.test(ch) ? (
            <span
              key={i}
              className={`relative flex h-16 w-11 items-center justify-center overflow-hidden rounded-lg text-4xl font-bold tabular-nums shadow-inner sm:h-24 sm:w-16 sm:text-6xl ${
                accent ? 'bg-[#0284c7] text-white' : 'bg-[#082f49] text-white'
              }`}
            >
              <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
              <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-black/30 to-transparent" />
              <span className="relative">{ch}</span>
            </span>
          ) : (
            <span key={i} className={`pb-1 text-3xl font-bold sm:text-5xl ${ink}`}>
              {ch}
            </span>
          ),
        )}
      </div>
      <span className={`pb-1 text-base font-semibold sm:text-xl ${ocean}`}>{unit}</span>
    </div>
  );
}

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#f0f9ff]"
      jsonLd={[
        appLd('Free walking and running tracker: GPS km, time, pace, steps and a route map for every walk you start. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, '10,000 steps a day'),
      ]}
    >
      {/* Hero: odometer */}
      <section className="relative overflow-hidden border-b border-[#bae6fd] bg-[#f0f9ff]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 50% at 50% 80%, rgba(2,132,199,0.14), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#047a3a]"
          loginClass="text-[#0c4a6e] hover:text-[#082f49]"
          ctaClass="bg-[#082f49] text-white hover:bg-[#0c4a6e]"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-4 pt-8 pb-16 text-center sm:px-6 md:pt-14 md:pb-24">
          <div className="flex max-w-3xl flex-col items-center gap-6">
            <p className={`w-fit rounded-full bg-[#0284c7]/10 px-3 py-1 text-xs font-semibold ${ocean}`}>Steps · km · calories</p>
            <h1 className={`text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.4rem] ${ink}`}>
              10,000 steps a day: <span className="text-[#0284c7]">how far is that, really?</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#0c4a6e]">
              About 7–8 km for most adults, roughly 1½ hours of walking. Here is what it means for your height, your calories and your
              health, and how to fit it into a normal day.
            </p>
          </div>
          <figure
            className="flex w-full flex-col items-center gap-4 sm:gap-5"
            role="img"
            aria-label="A step counter reading 10,000 steps, equal to about 7.5 km"
          >
            <div aria-hidden className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
              <Wheels text="10,000" unit="steps" />
              <span className={`text-3xl font-bold sm:text-4xl ${ocean}`}>≈</span>
              <Wheels text="7.5" unit="km" accent />
            </div>
            <figcaption aria-hidden className="text-sm text-[#0c4a6e]/80">
              For a 180 cm adult. Shorter strides cover less; see the table below.
            </figcaption>
          </figure>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={SIGNUP_HREF}
              className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
            >
              Track my walks free
            </Link>
            <a href="#by-height" className="rounded-xl border border-[#7dd3fc] bg-white px-6 py-3.5 text-base font-semibold text-[#082f49] hover:bg-[#e0f2fe]">
              Km for my height
            </a>
          </div>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className={`text-sm font-semibold tracking-wide uppercase ${ocean}`}>Short answer: how many km is 10,000 steps?</h2>
        <p className={`mt-3 text-xl leading-relaxed sm:text-2xl ${ink}`}>
          10,000 steps is about 7–8 km for most adults, with a walking stride of about 0.7–0.8 m. It takes roughly 85–100 minutes of
          walking and burns very roughly 200–300 kcal, depending on your weight and speed. It is a useful goal, not a magic number:
          any increase from where you are now counts.
        </p>
      </section>

      {/* By height + time/kcal */}
      <section id="by-height" className="scroll-mt-8 border-y border-[#bae6fd] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="grid gap-12 md:grid-cols-2 [&>*]:min-w-0">
            <div>
              <p className={kick}>Distance</p>
              <h2 className={h2}>10,000 steps in km, by height</h2>
              <p className="mt-3 text-[17px] leading-relaxed text-[#404040]">
                Your stride (one step) is roughly 0.41–0.42 × your height. Taller people take longer steps, so they cover more ground.
              </p>
              <figure className="mt-6 flex flex-col gap-2">
                <div className="overflow-hidden rounded-2xl border border-[#bae6fd]">
                  <table className="w-full text-left text-[15px]">
                    <thead className="bg-[#e0f2fe] text-[#0c4a6e]">
                      <tr>
                        <th scope="col" className="p-3.5 font-semibold sm:p-4">Height</th>
                        <th scope="col" className="p-3.5 font-semibold sm:p-4">Stride</th>
                        <th scope="col" className="p-3.5 font-semibold text-[#0369a1] sm:p-4">10,000 steps</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e0f2fe]">
                      {STRIDE.map(([h, s, km]) => (
                        <tr key={h}>
                          <th scope="row" className={`p-3.5 font-semibold tabular-nums sm:p-4 ${ink}`}>
                            {h} cm
                          </th>
                          <td className="p-3.5 text-[#525252] tabular-nums sm:p-4">~{s} m</td>
                          <td className="p-3.5 font-semibold text-[#0369a1] tabular-nums sm:p-4">≈ {km} km</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <figcaption className="text-sm text-[#64748b]">
                  Rough figures for normal walking. Brisk walking lengthens your stride a little; walking uphill or in a crowd shortens it.
                </figcaption>
              </figure>
              <p className="mt-6 text-[17px] leading-relaxed text-[#404040]">
                Want your own number? Try the <L href="/steps-to-km-calculator">steps to km calculator</L>.
              </p>
            </div>
            <div>
              <p className={kick}>Time and calories</p>
              <h2 className={h2}>How long it takes and what it burns</h2>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                <li className="rounded-2xl bg-[#f0f9ff] p-5 ring-1 ring-[#bae6fd]">
                  <p className={`text-3xl font-semibold tracking-tight tabular-nums ${ink}`}>~100 min</p>
                  <p className="mt-1 text-sm text-[#0c4a6e]">at a normal pace, about 100 steps a minute</p>
                </li>
                <li className="rounded-2xl bg-[#f0f9ff] p-5 ring-1 ring-[#bae6fd]">
                  <p className={`text-3xl font-semibold tracking-tight tabular-nums ${ink}`}>~85 min</p>
                  <p className="mt-1 text-sm text-[#0c4a6e]">brisk, about 115–120 steps a minute</p>
                </li>
              </ul>
              <figure className="mt-6 flex flex-col gap-2">
                <div className="overflow-hidden rounded-2xl border border-[#bae6fd]">
                  <table className="w-full text-left text-[15px]">
                    <thead className="bg-[#e0f2fe] text-[#0c4a6e]">
                      <tr>
                        <th scope="col" className="p-3.5 font-semibold sm:p-4">Body weight</th>
                        <th scope="col" className="p-3.5 font-semibold text-[#0369a1] sm:p-4">10,000 steps (~7 km)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e0f2fe]">
                      {KCAL.map(([kg, kcal]) => (
                        <tr key={kg}>
                          <th scope="row" className={`p-3.5 font-semibold tabular-nums sm:p-4 ${ink}`}>
                            {kg} kg
                          </th>
                          <td className="p-3.5 font-semibold text-[#0369a1] tabular-nums sm:p-4">~{kcal} kcal</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <figcaption className="text-sm text-[#64748b]">
                  Rule of thumb: about 0.5 kcal per kg of body weight per km of walking. An estimate only; real numbers vary.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Magic number */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>The big question</p>
        <h2 className={h2}>Is 10,000 steps a magic number?</h2>
        <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            Not really. The figure is often said to come from a 1960s Japanese pedometer advert, not from a medical study. It stuck
            because it is round and easy to remember.
          </p>
          <p>
            Research since then generally finds that more daily steps go with better health, and that many of the benefits start
            well below 10,000. Older adults in particular seem to benefit at lower counts. Walking faster, not just longer, may also
            help.
          </p>
          <p>
            So use 10,000 as a goal if it motivates you, but do not feel you have failed at 7,000. The most useful step is the jump from
            very little walking to some. Health guidelines also suggest about 150 minutes of moderate activity a week, and a brisk
            walk counts.
          </p>
        </div>
        <aside className="mt-8 rounded-2xl bg-[#e0f2fe] p-5 text-[15px] leading-relaxed text-[#0c4a6e]">
          <b className={ink}>Start where you are.</b> Walking 3,000 steps a day now? Aim for 4,500 next week and add about 1,000 a week
          from there. If you have knee, hip or heart problems, or diabetes, ask your doctor how much walking suits you.
        </aside>
      </section>

      {/* A day that adds up */}
      <section className="border-y border-[#bae6fd] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Make it easy</p>
          <h2 className={h2}>How to reach 10,000 steps in a normal Indian day</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#404040]">
            You do not need one 90-minute walk. Small walks add up. Here is one example day, with rough step counts.
          </p>
          <ol className="mt-10 flex flex-col divide-y divide-[#e0f2fe] rounded-3xl border border-[#bae6fd]">
            {DAY.map(([time, what, steps], i) => {
              const running = DAY_TOTALS[i];
              const pct = Math.round((running / 10000) * 100);
              return (
                <li key={what} className="grid gap-2 p-4 sm:grid-cols-[6rem_1fr_11rem] sm:items-center sm:gap-6 sm:p-5 [&>*]:min-w-0">
                  <span className={`text-sm font-semibold tabular-nums ${ocean}`}>{time}</span>
                  <p className={`leading-snug ${ink}`}>
                    {what} <span className="font-semibold whitespace-nowrap text-[#0369a1]">+{steps.toLocaleString('en-IN')}</span>
                  </p>
                  <div className="flex items-center gap-3">
                    <span className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[#e0f2fe]" aria-hidden>
                      <span className="block h-full rounded-full bg-[#0284c7]" style={{ width: `${pct}%` }} />
                    </span>
                    <span className={`w-14 shrink-0 text-right text-sm font-semibold tabular-nums ${ink}`}>{running.toLocaleString('en-IN')}</span>
                  </div>
                </li>
              );
            })}
          </ol>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Walk and talk', 'Take phone calls on your feet, pacing the balcony or corridor.'],
              ['Rainy or hot day?', 'Walk early, walk in a mall, or walk laps at home during TV ad breaks.'],
              ['Make it social', 'An evening walk with family or a friend is easier to keep up than walking alone.'],
              ['Pair it with a habit', 'After every meal, or after morning chai, walk for 10 minutes.'],
            ].map(([t, b]) => (
              <li key={t} className="rounded-2xl bg-[#f0f9ff] p-5 ring-1 ring-[#bae6fd]">
                <h3 className={`font-semibold ${ink}`}>{t}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#525252]">{b}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
            Walking to lose weight? See <L href="/walking-for-weight-loss">walking for weight loss</L> for a weekly plan and how food fits
            in. Stuck indoors? The <L href="/home-workout-and-walking-plan">home workout and walking plan</L> mixes both.
          </p>
        </div>
      </section>

      {/* RepUp */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
        <div className="flex justify-center md:order-2">
          <PhoneMock screen="run-summary" theme="light" />
        </div>
        <div>
          <p className={kick}>In RepUp</p>
          <h2 className={h2}>How RepUp counts your steps</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-[#404040]">
            RepUp is a free walking, running, gym and calorie tracker with no ads. In Running mode, pick Walk and tap Start. When you
            finish, you see km, time, pace, steps, calories (~) and your route on a map.
          </p>
          <ul className="mt-6 flex flex-col gap-3 text-[15px] leading-relaxed text-[#404040]">
            {[
              ['Motion sensor first', 'Steps are counted with your phone’s motion sensor when it has one.'],
              ['Otherwise estimated', 'If not, RepUp estimates steps from the GPS distance and shows them with a ~.'],
              ['Only on walks you start', 'RepUp is not an all-day pedometer. It counts steps during the walks and runs you track.'],
              ['Screen on while tracking', 'RepUp is a web app: keep the screen on and RepUp open, phone in hand or an armband.'],
            ].map(([t, b]) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#0369a1] text-[11px] font-bold text-white">
                  ✓
                </span>
                <p className="min-w-0">
                  <b className={ink}>{t}.</b> {b}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[17px] leading-relaxed text-[#404040]">
            Your week view and Progress show weekly km, so you can see your walking grow. More on the{' '}
            <L href="/walking-tracker-app">walking tracker app</L> page.
          </p>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="10,000 steps: questions" />

      <CtaBand
        title="Every walk counts. Track it free."
        body="Km, time, pace, steps and a route map for every walk you start in RepUp. No ads."
        cta="Track my walks free"
      />
    </LandingShell>
  );
}
