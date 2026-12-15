import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /how-to-start-running. Archetype "talk-test traffic light": a pale mint page
 * whose hero is a drawn traffic light (green lit) with the talk test written
 * beside each lamp: full sentences = easy, a few words = slow down, can't
 * talk = walk. Accent: teal #0d9488 (small text #115e59, dark #042f2e).
 * Main keywords: how to start running, running for beginners, beginner
 * running tips, how to start jogging, how slow should I run, running tips
 * for beginners India.
 */

const PATH = '/how-to-start-running';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How to Start Running: A Simple Beginner Guide | RepUp',
  description:
    'How to start running from zero: walk-run sessions, how slow easy really is (the talk test), how often to run, your first 4 weeks, shoes and common mistakes.',
  keywords: [
    'how to start running',
    'running for beginners',
    'beginner running tips',
    'how to start jogging',
    'how slow should I run as a beginner',
    'running tips for beginners India',
    'walk run method',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How do I start running if I am completely unfit?',
    a: 'Start with walking, then add very short jogs. A first session can be 5 minutes of brisk walking, then 1 minute of slow jogging and 2 minutes of walking, repeated 5–6 times, and a 5-minute walk to finish. Do this three times a week and make the jogs a little longer each week.',
  },
  {
    q: 'How slow should a beginner run?',
    a: 'Slow enough to talk in full sentences. If you can only say a few words, slow down. If you cannot talk at all, walk. For many beginners this feels almost too slow, and that is fine: it is the pace that lets you keep going and come back next time.',
  },
  {
    q: 'How many days a week should a beginner run?',
    a: 'Three days a week with a rest day or an easy walk in between is a good start, for example Monday, Wednesday and Saturday. Running every day leaves no time for your legs, joints and tendons to adapt.',
  },
  {
    q: 'Is it OK to walk during a run?',
    a: 'Yes. Walk breaks are how most beginners start, and many experienced runners still use them on long runs. A walk break is part of the session, not a failure.',
  },
  {
    q: 'What is the best time to run in India?',
    a: 'In hot months, early morning before the sun is strong, or after sunset, is usually the most comfortable and safest. Drink water before and after, and choose a park, colony road or ground with less traffic.',
  },
  {
    q: 'Do I need special shoes to start running?',
    a: 'You need comfortable sports shoes that fit well and are made for running or walking, not expensive ones. Leave about a thumb’s width of space in front of your longest toe. Old, worn-out shoes or flat canvas shoes are not a good idea for regular running.',
  },
  {
    q: 'Can RepUp track my first runs for free?',
    a: 'Yes. RepUp is free with no ads. In Running mode, tap Start and it records GPS km, time, pace and a split for every km. Keep the screen on and RepUp open while you run, because it is a web app and GPS pauses when the screen turns off.',
  },
];

const FIRST_SESSION = [
  { name: 'Walk briskly for 5 minutes', text: 'Arms swinging, a little faster than normal walking. This warms up your legs and heart.' },
  { name: 'Jog slowly for 1 minute', text: 'Short steps, relaxed shoulders, slow enough to talk. Land softly under your body, not far in front.' },
  { name: 'Walk for 2 minutes', text: 'Walk until your breathing settles. Then jog again. Repeat the jog + walk pair 5 or 6 times.' },
  { name: 'Walk easy for 5 minutes', text: 'Cool down with an easy walk. Finish feeling like you could have done a little more.' },
];

const MONTH = [
  { w: 'Week 1', jog: '1 min', walk: '2 min', goal: 'Get used to moving. Three sessions, about 25 minutes each including warm-up.' },
  { w: 'Week 2', jog: '1½–2 min', walk: '2 min', goal: 'Jogs get a little longer. Breathing should still let you talk.' },
  { w: 'Week 3', jog: '3 min', walk: '2 min', goal: 'First “real” run blocks. If week 2 felt hard, repeat it first.' },
  { w: 'Week 4', jog: '4–5 min', walk: '2 min', goal: 'You now jog more than you walk. Keep the pace easy, not faster.' },
];

const KIT = [
  ['Running or walking shoes', 'That fit well, with a thumb’s width of room at the toe. Try them in the evening, when feet are a little bigger.'],
  ['Socks that are not thick cotton', 'Sports or synthetic socks stay drier, which helps avoid blisters.'],
  ['Light, quick-dry clothes', 'A synthetic T-shirt and shorts or track pants. Cotton gets heavy with sweat in humid weather.'],
  ['A cap and water', 'For sun and heat. Drink before and after; carry water if you run for longer.'],
  ['A supportive sports bra', 'For women, this makes running much more comfortable.'],
  ['An armband or a firm grip', 'If you track with your phone, keep it in your hand or an armband with the screen on.'],
];

const MISTAKES = [
  ['Running too fast', 'The number one beginner mistake. If you cannot talk, you are going too fast for now.'],
  ['Doing too much too soon', 'Your heart and lungs adapt faster than your shins, knees and tendons. Add a little each week, not a lot.'],
  ['Running every day', 'Rest days are when your body gets stronger. Three runs a week is plenty at the start.'],
  ['Skipping the warm-up walk', 'Five minutes of brisk walking makes the first jog feel far easier.'],
  ['Running in the midday heat', 'In Indian summers, run early morning or after sunset. Heat makes everything feel harder.'],
  ['Pushing through sharp pain', 'Normal tiredness is fine. Sharp or worsening pain, or pain that makes you limp, means stop and rest.'],
];

const LIGHTS = [
  { c: '#22c55e', glow: 'rgba(34,197,94,0.55)', on: true, talk: 'Full sentences', what: 'Easy. This is your pace.' },
  { c: '#f59e0b', glow: 'rgba(245,158,11,0.45)', on: false, talk: 'Only a few words', what: 'Too quick for now. Slow down.' },
  { c: '#ef4444', glow: 'rgba(239,68,68,0.45)', on: false, talk: 'Can’t talk, gasping', what: 'Walk until you can talk again.' },
];

const teal = 'text-[#115e59]';
const ink = 'text-[#042f2e]';
const h2 = `text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${ink}`;
const kick = `mb-3 text-sm font-semibold tracking-wide uppercase ${teal}`;

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#0f766e] underline decoration-[#0d9488]/40 underline-offset-4 hover:decoration-[#0d9488]">
      {children}
    </Link>
  );
}

function TrafficLight() {
  return (
    <figure
      className="mx-auto flex w-full max-w-md items-stretch gap-4 sm:gap-6"
      role="img"
      aria-label="The talk test as a traffic light. Green, you can talk in full sentences: easy, this is your pace. Amber, only a few words: slow down. Red, you cannot talk: walk."
    >
      <div aria-hidden className="flex shrink-0 flex-col items-center">
        <div className="flex flex-col gap-4 rounded-[2rem] bg-[#042f2e] p-4 shadow-2xl shadow-[#042f2e]/30 sm:gap-5 sm:p-5">
          {LIGHTS.map((l) => (
            <span
              key={l.talk}
              className="block size-14 rounded-full sm:size-16"
              style={{
                background: l.on ? l.c : `color-mix(in srgb, ${l.c} 22%, #042f2e)`,
                boxShadow: l.on ? `0 0 28px 6px ${l.glow}` : 'inset 0 2px 6px rgba(0,0,0,0.5)',
              }}
            />
          ))}
        </div>
        <span className="h-10 w-3 rounded-b bg-[#042f2e]/80" />
      </div>
      <ul aria-hidden className="flex min-w-0 flex-1 flex-col justify-around gap-3 pb-10">
        {LIGHTS.map((l) => (
          <li
            key={l.talk}
            className={`rounded-2xl border p-3 sm:p-4 ${l.on ? 'border-[#0d9488] bg-white shadow-lg shadow-[#0d9488]/15' : 'border-[#99f6e4] bg-white/60'}`}
          >
            <p className="flex items-center gap-2 text-[15px] font-semibold text-[#042f2e] sm:text-base">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: l.c }} />
              <span className="min-w-0">“{l.talk}”</span>
            </p>
            <p className={`mt-0.5 text-sm ${l.on ? 'font-semibold text-[#0f766e]' : 'text-[#52525b]'}`}>{l.what}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#f0fdfa]"
      jsonLd={[
        appLd('Free running tracker for beginners: GPS km, time, pace and a split for every km, or add a run by hand. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'How to start running'),
        howToLd('How to do your first walk-run session', FIRST_SESSION),
      ]}
    >
      {/* Hero: talk-test traffic light */}
      <section className="relative overflow-hidden border-b border-[#ccfbf1] bg-[#f0fdfa]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(45% 55% at 80% 45%, rgba(13,148,136,0.16), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#047a3a]"
          loginClass="text-[#134e4a] hover:text-[#042f2e]"
          ctaClass="bg-[#042f2e] text-white hover:bg-[#134e4a]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className={`w-fit rounded-full bg-[#0d9488]/12 px-3 py-1 text-xs font-semibold ${teal}`}>Running for beginners · from zero</p>
            <h1 className={`text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem] ${ink}`}>
              How to start running: <span className="text-[#0d9488]">slower than you think</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#134e4a]">
              Walk, jog a little, walk again. Keep the jog slow enough to talk. Do it three times a week and add a bit each week.
              That is the whole secret, and this guide shows you how.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
              >
                Track my first run free
              </Link>
              <a
                href="#first-run"
                className="rounded-xl border border-[#0d9488]/40 bg-white px-6 py-3.5 text-base font-semibold text-[#042f2e] hover:bg-[#ccfbf1]/50"
              >
                Your first session
              </a>
            </div>
          </div>
          <TrafficLight />
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className={`text-sm font-semibold tracking-wide uppercase ${teal}`}>Short answer: how do I start running?</h2>
        <p className={`mt-3 text-xl leading-relaxed sm:text-2xl ${ink}`}>
          Start with walk-run sessions three times a week: walk briskly for 5 minutes, then jog for 1 minute and walk for 2,
          repeated 5–6 times. Jog slowly enough to talk in full sentences. Add a little more jogging each week, and rest or walk
          on the days in between.
        </p>
      </section>

      {/* First session */}
      <section id="first-run" className="scroll-mt-8 border-y border-[#ccfbf1] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Day one</p>
          <h2 className={h2}>Your first walk-run session (about 25 minutes)</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#404040]">
            The walk breaks are not cheating. They let your legs and lungs recover so you can jog again, and they protect your
            joints while they get used to running.
          </p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FIRST_SESSION.map((s, i) => (
              <li key={s.name} className="relative rounded-2xl bg-[#f0fdfa] p-6 ring-1 ring-[#ccfbf1]">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#0f766e] text-sm font-bold text-white">{i + 1}</span>
                <h3 className={`mt-4 text-lg font-semibold ${ink}`}>{s.name}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#525252]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How slow / how often */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 [&>*]:min-w-0">
          <div>
            <p className={kick}>How slow is easy?</p>
            <h2 className={h2}>Use the talk test, not a watch</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
              <p>
                Forget pace numbers for now. While you jog, say a sentence out loud, or chat with a friend. If you can speak in
                full sentences, you are at an easy pace. If you can only get out a few words, slow down. If you are gasping,
                walk.
              </p>
              <p>
                Easy might mean a jog that is barely faster than a brisk walk. That is normal. Your heart and lungs build the base
                at this pace, and you finish wanting to come back. Speed comes later, by itself.
              </p>
            </div>
          </div>
          <div>
            <p className={kick}>How often?</p>
            <h2 className={h2}>Three days a week, with a gap between</h2>
            <ul className="mt-6 grid grid-cols-7 gap-1.5" aria-label="Example week: run Monday, Wednesday and Saturday; rest or walk on other days">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => {
                const run = d === 'Mon' || d === 'Wed' || d === 'Sat';
                return (
                  <li
                    key={d}
                    className={`flex min-w-0 flex-col items-center gap-1 rounded-xl py-3 text-xs font-semibold ${
                      run ? 'bg-[#0f766e] text-white' : 'border border-dashed border-[#99f6e4] text-[#115e59]'
                    }`}
                  >
                    <span>{d}</span>
                    <span className="text-[10px] font-medium opacity-85">{run ? 'Run' : 'Rest'}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-[17px] leading-relaxed text-[#404040]">
              Running on alternate days gives your muscles, bones and tendons time to adapt. On rest days, an easy walk, yoga or
              light stretching is fine. Once three days feels easy for a month or more, you can add a fourth.
            </p>
          </div>
        </div>
      </section>

      {/* First 4 weeks */}
      <section className="border-y border-[#ccfbf1] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Your first month</p>
          <h2 className={h2}>The first 4 weeks at a glance</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#404040]">
            Three sessions a week. Each one starts with a 5-minute brisk walk and ends with a 5-minute easy walk, with about 15–20
            minutes of jog + walk in the middle.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MONTH.map((m) => (
              <li key={m.w} className="flex flex-col rounded-2xl border border-[#ccfbf1] bg-[#f0fdfa] p-6">
                <p className={`text-sm font-semibold ${teal}`}>{m.w}</p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className={`text-3xl font-semibold tracking-tight tabular-nums ${ink}`}>{m.jog}</span>
                  <span className="text-sm text-[#525252]">jog</span>
                </div>
                <p className="text-sm text-[#525252]">then {m.walk} walk, repeat</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#404040]">{m.goal}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
            Want the full week-by-week plan to 30 minutes of non-stop running? Follow the 8-week{' '}
            <L href="/couch-to-5k-plan">couch to 5K plan</L>. It picks up exactly where this month leaves off.
          </p>
        </div>
      </section>

      {/* Kit */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>What to wear</p>
        <h2 className={h2}>Shoes and clothes: simple is enough</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#404040]">
          You do not need a smartwatch or expensive gear to start. You need shoes that fit and clothes you can move in.
        </p>
        <ul className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
          {KIT.map(([t, b]) => (
            <li key={t} className="flex gap-3">
              <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-xs font-bold text-white">
                ✓
              </span>
              <div className="min-w-0">
                <h3 className={`font-semibold ${ink}`}>{t}</h3>
                <p className="mt-0.5 text-[15px] leading-relaxed text-[#525252]">{b}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Mistakes */}
      <section className="border-y border-[#ccfbf1] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Avoid these</p>
          <h2 className={h2}>Common beginner running mistakes</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MISTAKES.map(([t, b], i) => (
              <li key={t} className="rounded-2xl border border-[#e5e5e5] p-6">
                <span className="text-sm font-bold text-[#ef4444] tabular-nums">✕ {String(i + 1).padStart(2, '0')}</span>
                <h3 className={`mt-2 text-lg font-semibold ${ink}`}>{t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#525252]">{b}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
            Running in a hot city? Read <L href="/running-in-hot-weather">running in hot weather</L> before summer. Once you can
            jog for 20–30 minutes, <L href="/how-to-increase-running-stamina">building running stamina</L> is the next step.
          </p>
        </div>
      </section>

      {/* Doctor */}
      <section className="bg-[#042f2e] text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 [&>*]:min-w-0">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#5eead4] uppercase">Stay safe</p>
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">When to see a doctor first</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/75">
              Running is safe for most healthy people when you start slowly. Talk to a doctor before you begin if any of these
              apply to you.
            </p>
            <ul className="mt-6 flex flex-col gap-2.5 text-[15px] text-white/85">
              {[
                'A heart condition, high blood pressure or diabetes',
                'Asthma or another lung condition',
                'Joint, back or bone problems, or a recent injury',
                'You are pregnant or recently gave birth',
                'You have been inactive for years, especially if you are older',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#5eead4]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-[#ef4444]/40 bg-[#ef4444]/10 p-6 sm:p-8">
            <h3 className="text-xl font-semibold">Stop running and get checked if you feel</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-white/85">
              {[
                'Chest pain, pressure or tightness',
                'Dizziness, feeling faint, or fainting',
                'Unusual shortness of breath that does not settle when you walk',
                'A racing or irregular heartbeat',
                'Pain that makes you limp, or swelling that does not go down',
              ].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ef4444]" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/60">General information, not medical advice.</p>
          </div>
        </div>
      </section>

      {/* Track in RepUp */}
      <section className="border-b border-[#ccfbf1] bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="run-live" theme="light" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>How to track your first runs in RepUp</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#404040]">
              RepUp is a free gym, running and calorie tracker with no ads. It does not have a beginner plan inside the app or beep
              for walk breaks; it records what you do, so you can see your progress week by week.
            </p>
            <ol className="mt-6 flex flex-col gap-4">
              {[
                ['Switch to Running mode', 'Open the account menu and choose Running mode.'],
                ['Start after your warm-up walk', 'Tap Start. Keep tracking through the walk breaks; they are part of the session.'],
                ['Use the on-screen timer', 'Glance at the running clock to know when to switch between jog and walk. Tap the lock so pocket touches do nothing.'],
                ['Finish and look back', 'See km, time, pace, a split for every km and your route. The week view shows your run days.'],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0f766e] text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className={`font-semibold ${ink}`}>{t}</h3>
                    <p className="mt-0.5 leading-relaxed text-[#525252]">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 rounded-2xl bg-[#f0fdfa] p-4 text-[15px] leading-relaxed text-[#134e4a] ring-1 ring-[#ccfbf1]">
              <b className={ink}>Keep the screen on.</b> RepUp is a web app, so GPS pauses when the screen turns off or you switch
              apps. Hold the phone or use an armband. Ran without your phone? Add the run by hand. More on the{' '}
              <L href="/running-tracker-app">running tracker app</L> page.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Starting to run: questions" />

      <CtaBand
        title="Your first run can be mostly walking."
        body="Go slow, keep it to three days a week, and log every session free in RepUp."
        cta="Track my first run free"
      />
    </LandingShell>
  );
}
