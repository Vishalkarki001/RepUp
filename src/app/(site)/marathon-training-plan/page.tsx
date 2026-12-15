import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /marathon-training-plan. Archetype "highway milestone": a stone-grey page
 * whose hero is a big Indian roadside milestone (coloured cap "16 WEEKS",
 * white body "FINISH 42.2 km"); the four phases are a row of small milestones
 * along a road line. Accent: milestone orange #ea580c (small text #9a3412,
 * ink #1c1917).
 * Main keywords: marathon training plan, 16 week marathon training plan,
 * full marathon training plan, 42 km training plan, marathon training plan
 * India, first marathon plan.
 */

const PATH = '/marathon-training-plan';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Marathon Training Plan: 16 Weeks to 42.2 km | RepUp',
  description:
    'A 16-week full marathon training plan for runners who can already run a half: weekly long runs and km, key sessions, taper, fuel and race-day pacing.',
  keywords: [
    'marathon training plan',
    '16 week marathon training plan',
    'full marathon training plan',
    '42 km training plan',
    'marathon training plan India',
    'first marathon training plan',
    'marathon pace chart',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Can I train for a marathon in 16 weeks?',
    a: 'Yes, if you already run regularly and can cover about 15–20 km in one go, for example you have run a half marathon. If 10 km is still your longest run, spend a few months on a half marathon plan first.',
  },
  {
    q: 'What is the longest run before a marathon?',
    a: 'Many plans peak at about 30–32 km, three weeks before race day. Running the full 42.2 km in training is not needed and takes a long time to recover from. The taper and race-day energy help you cover the last 10 km.',
  },
  {
    q: 'How many km a week should I run for a marathon?',
    a: 'In this plan the weekly total grows from about 35 km to a peak of about 60 km. Experienced runners often do more, but for a first marathon a steady 45–60 km a week at the peak is enough for many people.',
  },
  {
    q: 'What should I eat and drink during a marathon?',
    a: 'Practise on your long runs first. Many runners sip water every 15–20 minutes and take a gel, banana or a few dates about every 30–45 minutes after the first hour. In heat and humidity, add electrolytes. Never try a new food or drink on race day.',
  },
  {
    q: 'How fast should I start a marathon?',
    a: 'Slower than your goal pace. Run the first 5 km about 10–15 seconds per km slower than your target, settle into goal pace, and only push after about 30 km if you still feel good. Starting too fast is the most common marathon mistake.',
  },
  {
    q: 'Can RepUp track a full marathon?',
    a: 'Yes, with limits. RepUp records GPS km, time, pace and a split for every km, with a voice update at each km. It is a web app, so the screen must stay on with RepUp open for the whole race, which uses a lot of battery. Start full and consider a power bank, or add the race by hand afterwards.',
  },
  {
    q: 'Is this marathon plan built into the RepUp app?',
    a: 'No. RepUp has no training plans inside the app. Use this page as your guide and log each run in RepUp to see your weekly km, longest run and pace.',
  },
];

type Phase = 'Base' | 'Build' | 'Peak' | 'Taper';

/** [week, phase, long run km, week total km, key mid-week session, long-run note, easier week?] */
const WEEKS: [number, Phase, number, string, string, string, boolean?][] = [
  [1, 'Base', 16, '35', '6 × 20 s strides after an easy run', 'All easy'],
  [2, 'Base', 18, '38', 'Tempo: 20 min comfortably hard', 'All easy'],
  [3, 'Base', 20, '42', '5 × 1 km at 10K effort, 2 min jog', 'All easy'],
  [4, 'Base', 14, '32', 'Easy runs + strides only', 'Easier week', true],
  [5, 'Build', 22, '45', 'Tempo: 25 min', 'All easy'],
  [6, 'Build', 24, '48', '6 × 1 km at 10K effort', 'All easy'],
  [7, 'Build', 26, '52', '8 km at goal marathon pace', 'All easy'],
  [8, 'Build', 18, '40', 'Easy runs only', 'Easier week; or a half marathon race', true],
  [9, 'Peak', 28, '55', 'Tempo: 30 min', 'Last 6 km at marathon pace'],
  [10, 'Peak', 30, '58', '10 km at marathon pace', 'All easy'],
  [11, 'Peak', 22, '46', '5 × 1 km at 10K effort', 'Easier week', true],
  [12, 'Peak', 30, '58', 'Tempo: 30 min', 'Last 8 km at marathon pace'],
  [13, 'Peak', 32, '62', '10 km at marathon pace', 'Longest run of the plan'],
  [14, 'Taper', 24, '48', 'Tempo: 20 min', 'All easy'],
  [15, 'Taper', 16, '36', '6 km with 3 km at marathon pace', 'All easy'],
  [16, 'Taper', 42.2, '~20 + race', '2–3 short easy runs, 4 × 1 min at marathon pace', 'Race day'],
];

const PHASES: { name: Phase; weeks: string; what: string }[] = [
  { name: 'Base', weeks: 'Weeks 1–4', what: 'Settle into 4–5 runs a week. Long run to 20 km.' },
  { name: 'Build', weeks: 'Weeks 5–8', what: 'Long run to 26 km. First marathon-pace work.' },
  { name: 'Peak', weeks: 'Weeks 9–13', what: 'Biggest weeks. Longest run 32 km.' },
  { name: 'Taper', weeks: 'Weeks 14–16', what: 'Run less, stay sharp, rest up for 42.2.' },
];

const WEEK_SHAPE: [string, string, 'long' | 'quality' | 'easy' | 'rest'][] = [
  ['Mon', 'Rest', 'rest'],
  ['Tue', 'Easy 8–10 km + strides', 'easy'],
  ['Wed', 'Key session', 'quality'],
  ['Thu', 'Easy 8 km + strength', 'easy'],
  ['Fri', 'Rest or walk', 'rest'],
  ['Sat', 'Easy 5–8 km', 'easy'],
  ['Sun', 'Long run', 'long'],
];

const SHAPE_STYLE = {
  long: 'bg-[#c2410c] text-white',
  quality: 'bg-[#1c1917] text-white',
  easy: 'bg-white text-[#1c1917] ring-1 ring-[#e7e5e4]',
  rest: 'border border-dashed border-[#d6d3d1] text-[#78716c]',
} as const;

/** [finish time, pace per km, halfway] */
const PACES: [string, string, string][] = [
  ['3:30', '4:59 /km', '1:45'],
  ['4:00', '5:41 /km', '2:00'],
  ['4:30', '6:24 /km', '2:15'],
  ['5:00', '7:07 /km', '2:30'],
  ['5:30', '7:49 /km', '2:45'],
  ['6:00', '8:32 /km', '3:00'],
];

const ink = 'text-[#1c1917]';
const rust = 'text-[#9a3412]';
const h2 = `text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${ink}`;
const kick = `mb-3 text-sm font-semibold tracking-wide uppercase ${rust}`;

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#c2410c] underline decoration-[#ea580c]/40 underline-offset-4 hover:decoration-[#ea580c]">
      {children}
    </Link>
  );
}

/** One roadside milestone: rounded coloured cap over a white body. */
function Stone({ cap, place, km, size = 'lg' }: { cap: string; place: string; km?: string; size?: 'lg' | 'sm' }) {
  const lg = size === 'lg';
  return (
    <div
      className={`flex flex-col overflow-hidden border-[#1c1917] bg-white shadow-xl shadow-[#1c1917]/15 ${
        lg ? 'w-[230px] rounded-t-[115px] border-4 sm:w-[270px] sm:rounded-t-[135px]' : 'w-full rounded-t-[999px] border-2'
      }`}
    >
      <div className={`flex items-end justify-center bg-[#c2410c] text-white ${lg ? 'h-[110px] pb-4 sm:h-[128px]' : 'h-12 pb-1.5'}`}>
        <span className={`font-bold tracking-wider ${lg ? 'text-lg sm:text-xl' : 'text-[10px] sm:text-xs'}`}>{cap}</span>
      </div>
      <div className={`flex flex-col items-center text-[#1c1917] ${lg ? 'gap-1 px-4 pt-5 pb-8' : 'px-1 pt-1.5 pb-2'}`}>
        <span className={`font-bold tracking-[0.2em] ${lg ? 'text-sm sm:text-base' : 'text-[9px] sm:text-[11px]'}`}>{place}</span>
        {km && <span className="text-7xl font-black tracking-tight tabular-nums sm:text-[5.25rem]">{km}</span>}
        {km && <span className="text-sm font-semibold text-[#57534e]">km</span>}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#fafaf9]"
      jsonLd={[
        appLd('Free running tracker for marathon training: GPS km, splits for every km, voice updates, weekly km and your longest run. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Marathon training plan'),
      ]}
    >
      {/* Hero: milestone */}
      <section className="relative overflow-hidden border-b border-[#e7e5e4] bg-[#f5f5f4]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(45% 55% at 78% 40%, rgba(234,88,12,0.14), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#047a3a]"
          loginClass="text-[#44403c] hover:text-[#1c1917]"
          ctaClass="bg-[#1c1917] text-white hover:bg-[#292524]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className={`w-fit rounded-full bg-[#ea580c]/12 px-3 py-1 text-xs font-semibold ${rust}`}>
              Full marathon · 16 weeks · 4–5 runs a week
            </p>
            <h1 className={`text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem] ${ink}`}>
              Marathon training plan: <span className="text-[#ea580c]">16 weeks to 42.2 km</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#44403c]">
              You have run a half. Now for the full distance. This plan grows your long run from 16 km to 32 km, adds marathon-pace
              running, then tapers you fresh for race day.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
              >
                Log my training free
              </Link>
              <a href="#plan" className="rounded-xl border border-[#d6d3d1] bg-white px-6 py-3.5 text-base font-semibold text-[#1c1917] hover:bg-[#f5f5f4]">
                See all 16 weeks
              </a>
            </div>
          </div>
          <div
            className="flex flex-col items-center"
            role="img"
            aria-label="A roadside milestone: 16 weeks on the cap, Finish, 42.2 km on the stone"
          >
            <div aria-hidden className="flex flex-col items-center">
              <Stone cap="16 WEEKS" place="FINISH" km="42.2" />
              <span className="h-3 w-[300px] max-w-[85vw] rounded-full bg-[#d6d3d1]" />
            </div>
          </div>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className={`text-sm font-semibold tracking-wide uppercase ${rust}`}>Short answer: how do I train for a marathon?</h2>
        <p className={`mt-3 text-xl leading-relaxed sm:text-2xl ${ink}`}>
          If you can already run 15–20 km, give yourself about 16 weeks. Run 4–5 times a week: mostly easy runs, one faster
          session and one long run that grows from about 16 km to 32 km, with an easier week every few weeks. Taper for the last 2–3
          weeks, practise your race food on long runs, and start the race slower than goal pace.
        </p>
      </section>

      {/* Ready + phases */}
      <section className="border-y border-[#e7e5e4] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr] [&>*]:min-w-0">
            <div>
              <p className={kick}>Before you start</p>
              <h2 className={h2}>Are you ready for this plan?</h2>
              <ul className="mt-6 flex flex-col gap-3 text-[17px] text-[#44403c]">
                {[
                  'You have been running 3–4 times a week for at least a few months',
                  'Your longest run is around 15–20 km, or you have finished a half marathon',
                  'You run about 25–35 km a week now',
                  'You have no current injury, and a doctor has OK’d you if you have a health condition',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#c2410c] text-xs font-bold text-white">
                      ✓
                    </span>
                    <span className="min-w-0 leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[17px] leading-relaxed text-[#44403c]">
                Not there yet? Build up with the <L href="/half-marathon-training-plan">half marathon training plan</L>, or the{' '}
                <L href="/10k-training-plan">10K training plan</L> if 10 km is still a stretch.
              </p>
            </div>
            <div>
              <p className={kick}>The road ahead</p>
              <h2 className={h2}>Four phases, sixteen weeks</h2>
              <div className="mt-8">
                <ol className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4 [&>*]:min-w-0">
                  {PHASES.map((p) => (
                    <li key={p.name} className="flex flex-col items-center text-center">
                      <div className="flex w-full flex-col items-center" aria-hidden>
                        <div className="w-16 sm:w-[72px]">
                          <Stone size="sm" cap={p.weeks.replace('Weeks ', 'W')} place={p.name.toUpperCase()} />
                        </div>
                        <span className="h-2 w-full rounded-full bg-[#e7e5e4]" />
                      </div>
                      <h3 className={`mt-3 font-semibold ${ink}`}>
                        {p.name} <span className={`text-sm font-medium ${rust}`}>· {p.weeks}</span>
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#57534e]">{p.what}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Typical week */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>A normal week</p>
        <h2 className={h2}>What a marathon training week looks like</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#44403c]">
          Five runs and two rest days. Hard days are hard, easy days are truly easy. Move days around your life, but keep a day
          between the key session and the long run.
        </p>
        <ol className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {WEEK_SHAPE.map(([d, t, k]) => (
            <li key={d} className={`flex flex-col gap-1 rounded-2xl p-4 lg:min-h-28 ${SHAPE_STYLE[k]}`}>
              <span className="text-xs font-semibold uppercase opacity-75">{d}</span>
              <span className="leading-snug font-semibold">{t}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Plan */}
      <section id="plan" className="scroll-mt-8 border-y border-[#e7e5e4] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The plan</p>
          <h2 className={h2}>16-week marathon training plan</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#44403c]">
            Long run and total km for every week, plus the one key session. Everything else is easy running at a talking pace. Weeks
            4, 8 and 11 are easier on purpose so your body can catch up.
          </p>
          <figure className="mt-10 flex flex-col gap-2">
            <div className="overflow-x-auto rounded-2xl border border-[#e7e5e4] bg-white">
              <table className="w-full text-left text-[15px]" style={{ minWidth: 760 }}>
                <thead className="bg-[#f5f5f4] text-[#44403c]">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Week</th>
                    <th scope="col" className="p-4 font-semibold text-[#c2410c]">Long run</th>
                    <th scope="col" className="p-4 font-semibold">Week total</th>
                    <th scope="col" className="p-4 font-semibold">Key session</th>
                    <th scope="col" className="p-4 font-semibold">Long run note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0efee]">
                  {WEEKS.map(([w, phase, long, total, key, note, easier]) => {
                    const race = w === 16;
                    return (
                      <tr key={w} className={race ? 'bg-[#fff7ed]' : easier ? 'bg-[#fafaf9]' : undefined}>
                        <th scope="row" className="p-4 align-top whitespace-nowrap">
                          <span className={`font-semibold ${ink}`}>W{w}</span>{' '}
                          <span className="text-xs font-medium text-[#78716c]">{phase}</span>
                        </th>
                        <td className="p-4 align-top">
                          <div className="flex items-center gap-3">
                            <span className={`w-14 shrink-0 font-semibold tabular-nums ${race ? 'text-[#ea580c]' : 'text-[#c2410c]'}`}>
                              {long} km
                            </span>
                            <span
                              aria-hidden
                              className={`hidden h-2 rounded-full sm:block ${easier ? 'bg-[#fdba74]' : 'bg-[#ea580c]'}`}
                              style={{ width: `${Math.round((Math.min(long, 32) / 32) * 72)}px` }}
                            />
                          </div>
                        </td>
                        <td className="p-4 align-top whitespace-nowrap text-[#44403c] tabular-nums">{total} km</td>
                        <td className="p-4 align-top text-[#44403c]">{key}</td>
                        <td className={`p-4 align-top ${race ? 'font-semibold text-[#9a3412]' : 'text-[#57534e]'}`}>{note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <figcaption className="text-sm text-[#78716c]">
              A general guide, not a personal or medical programme. Totals are rough; it is fine to run a little less. Warm up with
              10 minutes of easy running before key sessions.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Key sessions */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Key sessions</p>
        <h2 className={h2}>The five kinds of run in this plan</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Long run', 'The heart of marathon training. Slow and steady, about 45–90 seconds per km slower than marathon pace. Walk breaks at water stops are fine.'],
            ['Marathon-pace run', 'Running at your goal race pace so it feels familiar. It should feel controlled, not hard. Done mid-week or at the end of some long runs.'],
            ['Tempo run', '“Comfortably hard”: you can say a few words, not sentences. Builds the ability to hold a steady effort for a long time.'],
            ['1 km repeats', 'At about 10K effort with 2 minutes of easy jogging between. Keeps some speed in your legs. More ideas in our interval workouts guide.'],
            ['Easy run', 'Most of your km. A talking pace. Easy runs build the base and help you recover between the harder days.'],
            ['Strength', 'One or two short sessions a week of squats, lunges, calf raises and core may help your legs cope with the long runs.'],
          ].map(([t, b]) => (
            <li key={t} className="rounded-2xl border border-[#e7e5e4] bg-white p-6">
              <span aria-hidden className="mb-4 block h-2 w-8 rounded-t-full bg-[#ea580c]" />
              <h3 className={`text-lg font-semibold ${ink}`}>{t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#57534e]">{b}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#44403c]">
          More session ideas: <L href="/interval-running-workouts">interval running workouts</L>. For the gym side, see{' '}
          <L href="/strength-training-for-runners">strength training for runners</L>.
        </p>
      </section>

      {/* Taper + fuel */}
      <section className="border-y border-[#e7e5e4] bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 [&>*]:min-w-0">
          <div>
            <p className={kick}>Weeks 14–16</p>
            <h2 className={h2}>The taper: run less, not nothing</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#44403c]">
              <p>
                After your 32 km run, cut your weekly km by roughly a quarter, then by about half, then rest up in race week. Keep a
                little marathon-pace running so your legs stay sharp.
              </p>
              <p>
                It is normal to feel restless, heavy or worried during the taper. Do not add extra runs to “make up”. The hard work
                is done; now your body is recovering and getting ready.
              </p>
              <p>
                Sleep well, eat normal meals with a bit more rice, roti or other carbs in the last 2–3 days, and keep drinking water.
              </p>
            </div>
          </div>
          <div>
            <p className={kick}>Fuel and water</p>
            <h2 className={h2}>Practise race food on long runs</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                ['Before', 'A light, familiar breakfast 2–3 hours before: toast, banana, poha or idli. Not oily or very spicy.'],
                ['Every 15–20 min', 'Small sips of water. In heat and humidity, add an electrolyte drink or ORS on long runs.'],
                ['Every 30–45 min after the first hour', 'A gel, half a banana or a few dates. Test what your stomach likes in training.'],
                ['After', 'Water, then a meal with carbs and protein: dal-rice, curd, eggs or a sandwich.'],
              ].map(([t, b]) => (
                <li key={t} className="rounded-2xl bg-[#f5f5f4] p-4">
                  <p className={`font-semibold ${ink}`}>{t}</p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-[#57534e]">{b}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-[#57534e]">
              Many Indian races start very early to beat the heat. Do some long runs at the same early hour so your body and breakfast
              are used to it.
            </p>
          </div>
        </div>
      </section>

      {/* Race-day pacing */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
          <div>
            <p className={kick}>Race day</p>
            <h2 className={h2}>Marathon race-day pacing</h2>
            <ol className="mt-6 flex flex-col gap-4">
              {[
                ['Km 0–5: hold back', 'Run about 10–15 seconds per km slower than goal pace. The crowd will pull you; let it go.'],
                ['Km 5–30: settle in', 'Hold your goal pace and drink and fuel on schedule, before you feel thirsty or empty.'],
                ['Km 30–42.2: decide', 'If you feel good, slowly pick up. If not, hold on. Walking through a water stop is fine.'],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#c2410c] text-sm font-bold text-white">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className={`font-semibold ${ink}`}>{t}</h3>
                    <p className="mt-0.5 leading-relaxed text-[#57534e]">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[17px] leading-relaxed text-[#44403c]">
              Nothing new on race day: same shoes, socks, clothes and food you used on long runs. Work out your own numbers with the{' '}
              <L href="/running-pace-calculator">running pace calculator</L>.
            </p>
          </div>
          <figure className="flex flex-col gap-2">
            <div className="overflow-hidden rounded-2xl border border-[#e7e5e4] bg-white">
              <table className="w-full text-left text-[15px]">
                <thead className="bg-[#1c1917] text-white">
                  <tr>
                    <th scope="col" className="p-4 font-semibold">Finish time</th>
                    <th scope="col" className="p-4 font-semibold">Even pace</th>
                    <th scope="col" className="p-4 font-semibold">Halfway</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0efee]">
                  {PACES.map(([t, p, h]) => (
                    <tr key={t}>
                      <th scope="row" className={`p-4 font-semibold tabular-nums ${ink}`}>
                        {t}
                      </th>
                      <td className="p-4 font-semibold text-[#c2410c] tabular-nums">{p}</td>
                      <td className="p-4 text-[#57534e] tabular-nums">{h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="text-sm text-[#78716c]">Hours:minutes for 42.2 km at an even pace. Halfway is 21.1 km.</figcaption>
          </figure>
        </div>
      </section>

      {/* RepUp */}
      <section className="bg-[#1c1917] text-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center md:order-2">
            <PhoneMock screen="run-week" />
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#fdba74] uppercase">In RepUp</p>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">How to track marathon training in RepUp</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/75">
              RepUp is a free running, gym and calorie tracker with no ads. The plan is not built into the app; you follow this page
              and RepUp records every run.
            </p>
            <ul className="mt-6 flex flex-col gap-3 text-[15px] leading-relaxed text-white/80">
              {[
                'GPS km, moving time, average pace and a split for every km',
                'Voice and vibration at every km, so you can check pace without looking',
                'Progress: weekly km, your longest run, best pace and a pace chart',
                'Week view to check your 4–5 run days, and history by month',
                'Ran a race without the phone, or on a treadmill? Add it by hand',
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-[#ea580c]" />
                  <span className="min-w-0">{t}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4 text-[15px] leading-relaxed text-white/75">
              <b className="text-white">Battery and screen.</b> RepUp is a web app, so tracking needs the screen on and RepUp open.
              A 3–5 hour long run or race with the screen on can use a lot of battery: start at 100%, turn the brightness down, and
              carry a small power bank if you can. There is no watch app and no heart rate.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Marathon training: questions" />

      <CtaBand
        title="16 weeks. One long run at a time."
        body="Follow the plan here and log every km free in RepUp. No ads."
        cta="Log my training free"
      />
    </LandingShell>
  );
}
