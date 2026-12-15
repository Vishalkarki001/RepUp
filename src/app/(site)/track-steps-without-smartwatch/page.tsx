import Link from 'next/link';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, LandingShell, Prose, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { stepLengthM, stepsPerKm } from '@/lib/tools/steps';
import { fmt } from '@/lib/tools/units';

/**
 * /track-steps-without-smartwatch: a guide to counting steps and walking km with
 * just a phone (motion sensor, GPS, accuracy tips) and what RepUp does and
 * doesn't do (RUN_FACTS). Accent: green #16a34a.
 * Main keywords: track steps without smartwatch, step counter without watch,
 * count steps with phone, walking distance tracker phone, pedometer app free.
 */

const PATH = '/track-steps-without-smartwatch';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How to Track Steps Without a Smartwatch (Phone) | RepUp',
  description:
    'No smartwatch? Count steps and walking km with just your phone: the motion sensor, GPS and simple tips for better accuracy. Plus what RepUp can and can’t do.',
  keywords: ['track steps without smartwatch', 'step counter without watch', 'count steps with phone', 'walking distance tracker phone', 'free pedometer app', 'track walking without watch'],
});

const PER_KM_170 = stepsPerKm(stepLengthM(170)!);

const HOW = [
  { name: 'Switch to Running mode', text: 'Open the account menu in RepUp and choose Running mode. It covers walks too.' },
  { name: 'Pick Walk and tap Start', text: 'Choose Walk, then Start. RepUp begins measuring km with GPS and counting steps.' },
  { name: 'Keep RepUp on screen', text: 'Hold the phone or use an armband with RepUp open, and tap the lock button so stray touches do nothing.' },
  { name: 'Finish and check your walk', text: 'Tap Finish to see km, time, pace, steps, a calorie estimate (~) and your route on a map.' },
];

const WAYS = [
  {
    title: 'Your phone’s step counter',
    tag: 'All day',
    body: 'Many phones have a motion sensor and a built-in health or fitness app that counts steps in the background. Good for a daily total, as long as the phone is on you. Distance is usually estimated from steps.',
  },
  {
    title: 'A GPS walking app',
    tag: 'One walk',
    body: 'An app like RepUp measures the real distance of an outdoor walk with GPS, plus time, pace and your route, and counts steps during that walk. Best when you want accurate km.',
  },
  {
    title: 'Work it out',
    tag: 'No app',
    body: 'Know the distance (a park loop, a 400 m track)? Turn it into steps with a steps to km calculator, or count your steps over a known distance once to learn your step length.',
  },
];

const COMPARE = [
  ['Phone step counter', 'Yes, all day if on you', 'Estimated from steps', 'Misses steps when the phone is on a desk or in a bag'],
  ['GPS walking app (RepUp)', 'During the walk you start', 'Measured by GPS outdoors', 'Screen on and app open; no GPS distance on a treadmill'],
  ['Smartwatch or band', 'Yes, all day', 'Estimated, or GPS on some', 'Costs money; needs charging'],
];

const FAQS: Faq[] = [
  {
    q: 'Can I count steps without a smartwatch?',
    a: 'Yes. Most smartphones have a motion sensor that can count steps, and GPS that measures how far you walk. Keep the phone on you, in a trouser pocket, your hand or an armband, and use a step counter or walking app.',
  },
  {
    q: 'Is a phone as accurate as a smartwatch for steps?',
    a: 'Both are estimates. For normal walking with the phone in a pocket or hand, a phone can do a decent job. It counts nothing while it sits on a table, though, so a watch catches more of the small steps you take around the house.',
  },
  {
    q: 'Does RepUp count my steps all day?',
    a: 'No. RepUp counts steps only during a walk or run you start. It uses your phone’s motion sensor when one is available; otherwise it estimates steps from the GPS distance and shows them with a ~.',
  },
  {
    q: 'Does RepUp track with the screen off?',
    a: 'No. RepUp is a web app, so the phone pauses GPS when the screen turns off or you switch apps. Keep the screen on and RepUp open while you walk. If there is a gap, RepUp joins it with a straight line.',
  },
  {
    q: 'How do I track a treadmill walk without a watch?',
    a: 'GPS can’t measure a treadmill walk because you don’t move. Note the distance and time from the treadmill screen, then add the walk by hand in RepUp so it shows in your week and weekly km.',
  },
  {
    q: 'How many steps are in 1 km?',
    a: `It depends on your height and pace. For someone 170 cm tall walking normally it’s about ${fmt(PER_KM_170)} steps. Shorter people take more steps per km, taller people fewer.`,
  },
];

export default function TrackStepsWithoutSmartwatchPage() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free walking and running tracker for your phone: GPS km, time, pace, steps and a route map for every walk. No smartwatch needed. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Track steps without a smartwatch'),
        howToLd('How to track a walk and your steps with RepUp', HOW),
      ]}
    >
      <div className="border-b border-[#e5e5e5] bg-white">
        <SiteNav loginClass="text-[#404040] hover:text-[#0a0a0a]" ctaClass="bg-[#00c853] text-[#04140a] hover:bg-[#00b84f]" />
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14">
        <p className="text-sm font-semibold tracking-wide text-[#15803d] uppercase">Guide</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">How to track steps without a smartwatch</h1>
        <p className="text-lg leading-relaxed text-[#525252]">
          You don’t need a watch or a fitness band. The phone in your pocket can count your steps and measure how far you walk.
          Here’s how, how to make it more accurate, and what RepUp can and can’t do.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={SIGNUP_HREF} className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] hover:bg-[#00b84f]">
            Track my walk free
          </Link>
          <a href="#tips" className="rounded-xl border border-[#16a34a] bg-white px-6 py-3.5 text-base font-semibold text-[#14532d] hover:bg-[#f0fdf4]">
            Accuracy tips
          </a>
        </div>
      </section>

      <ShortAnswer label="Can I track steps with just my phone?">
        <p>
          Yes. Most phones have a motion sensor that counts steps and GPS that measures distance. Keep the phone on you, in a
          trouser pocket, your hand or an armband. For a walk, a free app like RepUp records GPS km, time, pace and steps; keep the
          screen on and RepUp open while you walk.
        </p>
      </ShortAnswer>

      <Section tone="white" title="Three ways to count steps with a phone">
        <Cards items={WAYS} />
        <div className="mt-8">
          <DataTable
            minWidth={560}
            head={['Method', 'Steps', 'Distance', 'Watch out for']}
            rows={COMPARE}
            caption="All step and distance numbers are estimates; GPS outdoors is usually the closest for distance."
          />
        </div>
      </Section>

      <Section id="tips" width="narrow" title="Tips for more accurate steps and km">
        <Prose>
          <ul>
            <li>
              <b>Keep the phone on your body.</b> A trouser pocket, your hand or an armband works best. In a handbag, backpack or
              pram the phone may miss steps.
            </li>
            <li>
              <b>Walk normally.</b> Very small, slow shuffling steps can be missed by the motion sensor.
            </li>
            <li>
              <b>Give GPS a good start.</b> Start outside under open sky. Tall buildings, tunnels and thick trees can make GPS less
              accurate.
            </li>
            <li>
              <b>Check against a known distance.</b> Walk a 400 m track lap or a measured park loop and compare.
            </li>
            <li>
              <b>Learn your step length.</b> Count your steps over 100 m once, then turn steps into km with the{' '}
              <A href="/steps-to-km-calculator">steps to km calculator</A>.
            </li>
            <li>
              <b>Use the same method every day.</b> Then even if the number is a little off, your trend is right.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section tone="white" width="narrow" title="Track a walk with RepUp in four steps">
        <Steps cols={2} steps={HOW.map((s) => ({ title: s.name, body: s.text }))} />
      </Section>

      <Section width="narrow" title="What RepUp does, and what it doesn’t">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#bbf7d0] bg-white p-6">
            <h3 className="text-lg font-semibold text-[#14532d]">It does</h3>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed text-[#404040]">
              <li>GPS km, moving time, average pace and a split for every km</li>
              <li>Steps with your phone’s motion sensor when available, otherwise estimated from distance (shown with ~)</li>
              <li>A calorie estimate (~) from distance and body weight</li>
              <li>Route map after the walk, and a voice update at every km</li>
              <li>Week view, weekly km and walks you add by hand</li>
              <li>Free, with no ads</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#e5e5e5] bg-[#f5f5f5] p-6">
            <h3 className="text-lg font-semibold">It doesn’t</h3>
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed text-[#404040]">
              <li>Count steps all day: only during a walk or run you start</li>
              <li>Track with the screen off: keep RepUp open on screen while you walk</li>
              <li>Work with a smartwatch: there’s no Apple Watch or Wear OS app</li>
              <li>Measure heart rate</li>
            </ul>
          </div>
        </div>
        <div className="mt-8">
          <Callout tone="note" title="Why the screen has to stay on">
            RepUp is a web app. Phones pause GPS for web apps when the screen turns off or you switch apps, and RepUp joins any gap
            with a straight line. Hold the phone or use an armband, and tap the lock button so pocket touches do nothing.
          </Callout>
        </div>
        <Prose className="mt-8">
          <p>
            More on walking: the <A href="/walking-tracker-app">walking tracker app</A>, whether{' '}
            <A href="/10000-steps-a-day">10,000 steps a day</A> is the right goal, and the{' '}
            <A href="/steps-to-km-calculator">steps to km calculator</A>.
          </p>
        </Prose>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="No watch? No problem." body="Free walking tracker on your phone: GPS km, steps and your route. No ads." cta="Track my walk free" />
    </LandingShell>
  );
}
