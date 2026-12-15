import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /muscle-ups-for-runners. Archetype "level map": a dark stone page whose hero
 * is a pull-up bar with six numbered levels hanging under it, the first ones
 * lit, the last ones locked. Each level card says when to move on.
 * Accent: amber #f59e0b (text #fbbf24) on warm stone #1c1917 (light FAQ band).
 * Main keywords: muscle ups for runners, muscle up progression, how to do a
 * muscle up, upper body workout for runners, pull ups for runners.
 */

const PATH = '/muscle-ups-for-runners';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Muscle Ups for Runners: Step-by-Step Progression | RepUp',
  description:
    'Should runners train muscle-ups? What they help, a 6-level progression from dead hang to first muscle-up with sets and reps, and how to fit it with running.',
  keywords: [
    'muscle ups for runners',
    'muscle up progression',
    'how to do a muscle up',
    'first muscle up',
    'pull ups for runners',
    'upper body workout for runners',
    'muscle up training plan',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Are muscle-ups good for runners?',
    a: 'They are not needed to run faster, but they are a useful and fun upper-body goal. Training for one builds grip, back, shoulders and core, which may help you keep a tall, relaxed posture late in a long run. Running and leg strength still matter more for race times.',
  },
  {
    q: 'How many pull-ups do I need before trying a muscle-up?',
    a: 'A common guide is 8–10 strict pull-ups, 3–5 chest-to-bar pull-ups and about 10 dips. You can start transition drills a little earlier, but strong, high pull-ups are what make the first muscle-up possible.',
  },
  {
    q: 'How long does it take to get a first muscle-up?',
    a: 'It varies a lot. Someone who already does 10 clean pull-ups may get there in a few weeks of practice. Starting from zero pull-ups, many people need several months. Move up a level only when you hit its goal.',
  },
  {
    q: 'Should I do muscle-up training before or after running?',
    a: 'It is upper-body work, so it hardly tires your legs. Doing it after an easy run or on a rest day from running works well. Do the hardest skill work while you are fresh, not at the end of a long, sweaty session.',
  },
  {
    q: 'Will upper-body muscle make me slower as a runner?',
    a: 'Unlikely. Two short bar sessions a week next to regular running builds strength more than size. Most runners stay about the same weight while their pull-ups go up.',
  },
  {
    q: 'Should I learn on a bar or on rings?',
    a: 'Start on a bar. Bars are easy to find in gyms and parks, and the movement is simpler to learn. Rings are harder on the wrists and shoulders because of the false grip and the moving rings.',
  },
  {
    q: 'Can I track pull-ups and muscle-ups in RepUp?',
    a: 'Yes. Add them as your own exercises if they are not in the list, and log reps for each set (leave kg empty for body weight). RepUp shows last time next to today, so you can see your pull-ups climb.',
  },
];

type Level = { n: number; name: string; what: string; sr: string; goal: string };

const LEVELS: Level[] = [
  {
    n: 1,
    name: 'Dead hang',
    what: 'Hang from the bar with straight arms, shoulders active (not shrugged into your ears).',
    sr: '3 × 20–40 s',
    goal: 'Hang 45–60 s in one go',
  },
  {
    n: 2,
    name: 'Scapular pulls',
    what: 'From a hang, keep arms straight and pull your shoulder blades down and back, so your body rises a few cm.',
    sr: '3 × 8–10',
    goal: '3 × 10 smooth, controlled reps',
  },
  {
    n: 3,
    name: 'Strict pull-ups',
    what: 'Chin over the bar, no swing. If you have zero, do slow negatives (jump up, lower in 3–5 s) or band-assisted reps.',
    sr: '4 × 3–6',
    goal: '8–10 strict pull-ups in one set',
  },
  {
    n: 4,
    name: 'Chest-to-bar + dips',
    what: 'Pull higher, until the bar touches your lower chest. Add straight-bar or parallel-bar dips for the top half.',
    sr: '4 × 3–5 · dips 3 × 6–10',
    goal: '3–5 chest-to-bar, about 10 dips',
  },
  {
    n: 5,
    name: 'Transition drills',
    what: 'Negatives: jump to the top, lower slowly through the turn-over. Band-assisted muscle-ups with a light band.',
    sr: '4 × 2–3 each',
    goal: 'Smooth 3–5 s negatives, easy band reps',
  },
  {
    n: 6,
    name: 'First muscle-up',
    what: 'Fresh, at the start of the session. A strong, high pull, then lean the chest over the bar and press out.',
    sr: '5–6 × 1, rest 2–3 min',
    goal: 'One clean rep. Then build to 3.',
  },
];

const SESSION: [string, string, string][] = [
  ['Warm-up', '5 min', 'Arm circles, band pull-aparts, 2 easy hangs, 3 scapular pulls'],
  ['Skill', '8–10 min', 'Your current level, while you are fresh'],
  ['Strength', '8–10 min', 'The level below, for clean, higher reps'],
  ['Support', '5 min', 'Dips or push-ups 2–3 sets, hollow hold 3 × 20–30 s'],
];

const WEEK: [string, string, 'bar' | 'run' | 'long' | 'rest'][] = [
  ['Mon', 'Rest', 'rest'],
  ['Tue', 'Easy run + bar session', 'bar'],
  ['Wed', 'Intervals or tempo', 'run'],
  ['Thu', 'Easy run', 'run'],
  ['Fri', 'Bar session (no run)', 'bar'],
  ['Sat', 'Long run', 'long'],
  ['Sun', 'Rest or walk', 'rest'],
];

const WEEK_STYLE = {
  bar: 'bg-[#f59e0b] text-[#1c1917]',
  run: 'border border-white/10 bg-[#292524] text-white',
  long: 'border border-[#f59e0b]/50 bg-[#292524] text-white',
  rest: 'border border-dashed border-white/20 text-white/60',
} as const;

const STEPS = [
  { name: 'Add your bar exercises', text: 'In Workout mode, add Dead hang, Pull-up, Chest-to-bar pull-up, Dips or Muscle-up to a day. Missing one? Create it as your own exercise.' },
  { name: 'Put them on bar days', text: 'Add them to two days of your weekly plan, for example Tuesday and Friday, with sets × reps for your current level.' },
  { name: 'Log reps for every set', text: 'Leave kg empty for body weight. For a timed hang, many people type the seconds in the reps box (30 = 30 s).' },
  { name: 'Watch the reps climb', text: 'RepUp shows what you did last time next to today, and a chart per exercise, so you know when you hit a level’s goal.' },
];

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#fbbf24] underline decoration-[#fbbf24]/50 underline-offset-4 hover:decoration-[#fbbf24]">
      {children}
    </Link>
  );
}

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#fbbf24] uppercase';

export default function MuscleUpsForRunnersPage() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#1c1917] text-white"
      jsonLd={[
        appLd('Free workout tracker for runners: log pull-ups, dips and muscle-up practice set by set, and track runs with GPS in the same account.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Muscle ups for runners'),
        howToLd('How to train for your first muscle-up as a runner', LEVELS.map((l) => ({ name: l.name, text: `${l.what} ${l.sr}. Move on when: ${l.goal}.` }))),
      ]}
    >
      {/* Hero: level map under a bar */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(50% 55% at 78% 35%, rgba(245,158,11,0.16), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#fbbf24]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-[#f59e0b] text-[#1c1917] hover:bg-[#fbbf24]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-3 py-1 text-xs font-medium text-[#fcd34d]">
              Upper body for runners · 6 levels
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              Muscle-ups for runners: <span className="text-[#fbbf24]">from dead hang to your first rep</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              Should runners bother? What it builds, the six levels to climb with sets and reps, and how two short bar sessions fit
              around your running week.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-black/30 hover:bg-[#00b84f]"
              >
                Track my pull-ups free
              </Link>
              <a href="#levels" className="rounded-xl border border-[#f59e0b]/50 px-6 py-3.5 text-base font-semibold hover:bg-[#f59e0b]/10">
                See the 6 levels
              </a>
            </div>
          </div>

          <div
            className="mx-auto w-full max-w-[400px]"
            role="img"
            aria-label="A pull-up bar with six levels under it: 1 dead hang, 2 scapular pulls, 3 strict pull-ups, 4 chest-to-bar and dips, 5 transition drills, 6 first muscle-up"
          >
            <div aria-hidden className="relative">
              {/* the bar */}
              <div className="h-1.5 rounded-full bg-[#44403c]" />
              <div className="flex justify-between px-6">
                <span className="h-6 w-2.5 bg-[#57534e]" />
                <span className="h-6 w-2.5 bg-[#57534e]" />
              </div>
              <div className="h-3 rounded-full bg-gradient-to-b from-[#d6d3d1] to-[#78716c] shadow-lg shadow-black/50" />
              <ol className="mt-5 grid grid-cols-2 gap-2.5 [&>*]:min-w-0">
                {LEVELS.map((l) => {
                  const lit = l.n <= 3;
                  const next = l.n === 4;
                  return (
                    <li
                      key={l.n}
                      className={`flex items-center gap-3 rounded-2xl border p-3 ${
                        lit
                          ? 'border-[#f59e0b]/40 bg-[#f59e0b]/12'
                          : next
                            ? 'border-[#f59e0b] bg-[#292524]'
                            : 'border-white/10 bg-[#0c0a09]/60 text-white/45'
                      }`}
                    >
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-base font-bold tabular-nums ${
                          lit ? 'bg-[#f59e0b] text-[#1c1917]' : next ? 'border-2 border-[#f59e0b] text-[#fbbf24]' : 'bg-white/5 text-white/40'
                        }`}
                      >
                        {lit ? '✓' : l.n}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm leading-snug font-semibold text-balance">{l.name}</span>
                        <span className={`block truncate text-xs ${lit || next ? 'text-white/60' : 'text-white/35'}`}>
                          {next ? 'You are here' : lit ? 'Done' : `Level ${l.n}`}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Short answer */}
      <section className="border-y border-white/10 bg-[#292524]">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
          <h2 className={kick}>Short answer: should runners train muscle-ups?</h2>
          <p className="text-xl leading-relaxed text-white sm:text-2xl">
            You don’t need muscle-ups to run faster, but they are a good upper-body goal: the training builds grip, back, shoulders and
            core. Climb in levels (dead hang, scapular pulls, pull-ups, chest-to-bar, then negatives and band-assisted transitions) with
            two 25-minute bar sessions a week on easy-run or rest days. A common guide is 8–10 strict pull-ups before your first attempt.
          </p>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Honest answer</p>
        <h2 className={h2}>What muscle-up training may do for a runner, and what it won’t</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 [&>*]:min-w-0">
          <div className="rounded-3xl border border-[#f59e0b]/30 bg-[#292524] p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[#fbbf24]">May help</h3>
            <ul className="mt-5 flex flex-col gap-4 text-[16px] leading-relaxed text-white/80">
              <li>
                <b className="text-white">Upper back and shoulders.</b> A stronger upper back may make it easier to run tall and keep
                your arms relaxed when you are tired.
              </li>
              <li>
                <b className="text-white">Grip.</b> Hanging and pulling build forearm and hand strength, useful in the gym and in daily
                life.
              </li>
              <li>
                <b className="text-white">Core and body control.</b> Keeping your body tight on the bar trains the same bracing you use to
                stop your trunk twisting as you run.
              </li>
              <li>
                <b className="text-white">A fun goal.</b> A clear target (one rep) on days you are not running keeps training interesting.
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0c0a09]/50 p-6 sm:p-8">
            <h3 className="text-xl font-semibold">Won’t do</h3>
            <ul className="mt-5 flex flex-col gap-4 text-[16px] leading-relaxed text-white/70">
              <li>
                <b className="text-white">Make you faster on its own.</b> Easy mileage, some faster running and leg strength matter much
                more for race times.
              </li>
              <li>
                <b className="text-white">Replace leg work.</b> If you only have time for one strength session, make it legs and hips.
                See <L href="/strength-training-for-runners">strength training for runners</L>.
              </li>
              <li>
                <b className="text-white">Happen fast from zero.</b> Starting with no pull-ups, plan on months, not weeks. That is
                normal.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Levels */}
      <section id="levels" className="scroll-mt-8 border-y border-white/10 bg-[#292524]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The progression</p>
          <h2 className={h2}>The muscle-up progression: 6 levels with sets and reps</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
            Start at the first level you can’t pass yet. Stay there until you hit its goal, then move up. Rest about 1.5–2 minutes
            between sets, and stop each set while your form is still clean.
          </p>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {LEVELS.map((l) => (
              <li key={l.n} className="flex flex-col rounded-3xl border border-white/10 bg-[#1c1917] p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#f59e0b] text-xl font-black text-[#1c1917] tabular-nums">
                    {l.n}
                  </span>
                  <h3 className="min-w-0 text-lg font-semibold text-balance">{l.name}</h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-white/70">{l.what}</p>
                <p className="mt-4 w-fit rounded-lg bg-[#0c0a09] px-3 py-1.5 text-sm font-semibold text-[#fcd34d] tabular-nums">{l.sr}</p>
                <p className="mt-auto pt-5 text-sm text-white/60">
                  <span className="font-semibold text-white">Move on when:</span> {l.goal}
                </p>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid max-w-3xl gap-4 text-[17px] leading-relaxed text-white/75">
            <p>
              <b className="text-white">The trick most people miss:</b> a muscle-up needs a <i>high</i> pull, not just a pull-up. Level 4
              (bar to chest) is where most of the strength comes from. Keep the bar close to your body and lean your chest over it at the
              top, instead of swinging your legs to get there.
            </p>
            <p>
              Each week, try to add one rep to one set, the same slow climb as <L href="/progressive-overload-tracker">progressive overload</L>{' '}
              with weights.
            </p>
          </div>
        </div>
      </section>

      {/* One session */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>One bar session</p>
        <h2 className={h2}>What a 25-minute bar session looks like</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
          Same shape at every level. Only the exercises change as you climb. A park bar or the pull-up bar at your gym is all you need.
        </p>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {SESSION.map(([t, mins, d], i) => (
            <li key={t} className="rounded-2xl border border-white/10 bg-[#292524] p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold">
                  <span className="mr-2 text-[#fbbf24] tabular-nums">{i + 1}.</span>
                  {t}
                </h3>
                <span className="shrink-0 text-sm text-white/55 tabular-nums">{mins}</span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-white/60">
          Example at level 4: chest-to-bar 4 × 3–5 (skill), strict pull-ups 3 × 6–8 (strength), dips 3 × 6–10 and hollow hold (support).
        </p>
      </section>

      {/* Week */}
      <section className="border-y border-white/10 bg-[#292524]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Your running week</p>
          <h2 className={h2}>Where two bar sessions fit next to running</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
            Pulling hardly tires your legs, so it is easy to place: after an easy run, or on a day without running. Keep it away from
            the hour before a hard run only because you want your energy for the run.
          </p>
          <ol className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {WEEK.map(([d, t, k]) => (
              <li key={d} className={`flex flex-col gap-1 rounded-2xl p-4 lg:min-h-32 ${WEEK_STYLE[k]}`}>
                <span className="text-xs font-semibold uppercase opacity-75">{d}</span>
                <span className="leading-snug font-semibold">{t}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl text-[17px] leading-relaxed text-white/75">
            Already lifting for your legs twice a week? Add the bar work to the end of those gym sessions instead, so you keep more rest
            days. The <L href="/running-and-lifting-schedule">running and lifting schedule</L> shows more week layouts.
          </p>
        </div>
      </section>

      {/* Safety */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Shoulders and elbows</p>
        <h2 className={h2}>Stay safe on the bar</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {[
            ['Warm up every time', 'Arm circles, band pull-aparts and a couple of easy hangs before any hard pulling.'],
            ['Strict before swing', 'Kipping and big leg swings put a lot of force on the shoulders. Earn them with strict strength first.'],
            ['Watch the elbows', 'An ache on the inside of the elbow often means too many reps too soon. Cut the sets for a week.'],
            ['Come down slowly', 'Learn to lower under control from the top. Never drop from the bar with straight, locked arms.'],
          ].map(([t, d]) => (
            <li key={t} className="rounded-2xl border border-white/10 bg-[#292524] p-6">
              <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#f59e0b]" />
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl rounded-2xl border border-[#f59e0b]/30 bg-[#f59e0b]/10 p-5 text-[15px] leading-relaxed text-[#fde68a]">
          Sharp pain, pain that stays after a session, or a shoulder that clicks and hurts: stop and see a doctor or physiotherapist.
          Normal muscle soreness for a day or two is fine.
        </p>
      </section>

      {/* Log it */}
      <section className="border-t border-white/10 bg-[#292524]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="week" className="rotate-2" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>How to track your muscle-up progress</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/75">
              RepUp is a free gym and running tracker. Bar sessions go in Workout mode; switch to Running mode from the account menu for
              your runs. Same account on phone and laptop.
            </p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.name} className="rounded-2xl border border-white/10 bg-[#1c1917] p-5">
                  <span className="text-sm font-bold text-[#fbbf24] tabular-nums">0{i + 1}</span>
                  <h3 className="mt-1 font-semibold">{s.name}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/70">{s.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 leading-relaxed text-white/75">
              Training for a race as well? See the <L href="/hybrid-training-plan">hybrid training plan</L> for a full week of running
              and gym.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#fafaf9] pt-4 text-[#0a0a0a]">
        <FaqSection faqs={FAQS} title="Muscle-ups for runners: questions" />
        <CtaBand
          title="One more rep each week. Log it free."
          body="Free, no ads. Bar work in Workout mode, runs in Running mode, one account."
          cta="Start tracking free"
        />
      </div>
    </LandingShell>
  );
}
