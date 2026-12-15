import { A, Callout, CtaBand, DataTable, FaqSection, LandingShell, Prose, Section, ShortAnswer } from '@/components/site/kit';
import { breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SiteNav } from '@/components/site/SiteChrome';
import { StepsToKmTool } from '@/components/site/StepsToKmTool';
import { kmToSteps, roundKm, stepLengthM, stepsPerKm, stepsTable, stepsToKm, TABLE_HEIGHTS } from '@/lib/tools/steps';
import { cmToFtIn, fmt } from '@/lib/tools/units';

/**
 * /steps-to-km-calculator: steps → km and km → steps from height (walking step
 * length ≈ 0.414 × height, an estimate). Accent: teal #0d9488.
 * Main keywords: steps to km, how many steps in 1 km, 10000 steps in km,
 * km to steps, steps to kilometers calculator.
 */

const PATH = '/steps-to-km-calculator';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Steps to Km Calculator: How Many Steps in 1 Km? | RepUp',
  description:
    'Free steps to km calculator: turn steps into km, or km into steps, from your height. See how many steps are in 1 km and what 10,000 steps is in km.',
  keywords: ['steps to km', 'how many steps in 1 km', '10000 steps in km', 'km to steps', 'steps to km calculator', 'steps to kilometers', 'step length by height'],
});

const ftIn = (cm: number) => {
  const { ft, inch } = cmToFtIn(Math.round(cm / 2.54) * 2.54);
  return `${ft}′${Math.round(inch)}″`;
};

/** Numbers for the copy, from the same maths as the calculator. */
const S170 = stepLengthM(170)!;
const PER_KM_170 = stepsPerKm(S170);
const KM_10K_170 = roundKm(stepsToKm(10000, S170)!);
const STEPS_5K_170 = kmToSteps(5, S170)!;
const PER_KM_150 = stepsPerKm(stepLengthM(150)!);
const PER_KM_180 = stepsPerKm(stepLengthM(180)!);
const KM_10K_150 = roundKm(stepsToKm(10000, stepLengthM(150)!)!);
const KM_10K_180 = roundKm(stepsToKm(10000, stepLengthM(180)!)!);

const TABLE = stepsTable();
const BY_HEIGHT = [150, 155, 160, 165, 170, 175, 180, 185, 190].map((h) => {
  const m = stepLengthM(h)!;
  return { h, cm: Math.round(m * 100), perKm: stepsPerKm(m) };
});

const FAQS: Faq[] = [
  {
    q: 'How many steps are in 1 km?',
    a: `For most adults, about ${fmt(PER_KM_180)} to ${fmt(PER_KM_150)} walking steps, depending on height. Someone 170 cm (5′7″) tall takes about ${fmt(PER_KM_170)} steps per km. Shorter people take more steps, taller people fewer.`,
  },
  {
    q: 'How many km is 10,000 steps?',
    a: `Roughly ${fmt(KM_10K_150, 1)} to ${fmt(KM_10K_180, 1)} km for most adults. At 170 cm it’s about ${fmt(KM_10K_170, 1)} km. Type your height in the calculator for your own number.`,
  },
  {
    q: 'How many steps is 5 km?',
    a: `About ${fmt(STEPS_5K_170)} steps for someone 170 cm tall, a little more if you are shorter and a little less if you are taller.`,
  },
  {
    q: 'How accurate is this?',
    a: 'It’s an estimate. Step length changes with pace, slopes, crowds, shoes and tiredness, so real numbers can be a bit higher or lower. For a closer number, measure your own step length (see “Measure your own step length” above).',
  },
  {
    q: 'Does it work for running?',
    a: 'No, it is for walking. Running steps are longer, so you take fewer steps per km when you run. The calculator would show too many km for running steps.',
  },
  {
    q: 'How can I count steps without a smartwatch?',
    a: 'Use your phone. Many phones have a motion sensor that counts steps, and GPS measures the distance. RepUp counts steps on a walk you start: with the motion sensor when available, otherwise estimated from the GPS distance (shown with ~).',
  },
];

export default function StepsToKmCalculatorPage() {
  return (
    <LandingShell path={PATH} jsonLd={[faqLd(FAQS), breadcrumbLd(PATH, 'Steps to km calculator')]}>
      <div className="border-b border-[#e5e5e5] bg-white">
        <SiteNav loginClass="text-[#404040] hover:text-[#0a0a0a]" ctaClass="bg-[#00c853] text-[#04140a] hover:bg-[#00b84f]" />
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14">
        <p className="text-sm font-semibold tracking-wide text-[#0f766e] uppercase">Free tool</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Steps to km calculator</h1>
        <p className="text-lg leading-relaxed text-[#525252]">
          Type your height and your steps to see how many km you walked, or switch it round to see how many steps a distance
          takes. Works with cm or feet and inches.
        </p>
        <StepsToKmTool />
      </section>

      <ShortAnswer label="How many steps in 1 km?">
        <p>
          About {fmt(PER_KM_180)} to {fmt(PER_KM_150)} walking steps for most adults, depending on height. At 170 cm (5′7″) it’s
          about {fmt(PER_KM_170)} steps per km, so 10,000 steps is about {fmt(KM_10K_170, 1)} km. Taller people cover more ground
          with each step.
        </p>
      </ShortAnswer>

      <Section tone="white" width="narrow" title="Steps to km chart" intro="Walking, by height. Find your steps on the left and your height along the top.">
        <DataTable
          minWidth={340}
          highlight={3}
          head={['Steps', ...TABLE_HEIGHTS.map((h) => `${h} cm`)]}
          rows={TABLE.map((r) => [fmt(r.steps), ...r.km.map((k) => `${fmt(k, 2)} km`)])}
          caption={`Heights: ${TABLE_HEIGHTS.map((h) => `${h} cm ≈ ${ftIn(h)}`).join(', ')}. Estimates for walking.`}
        />
      </Section>

      <Section width="narrow" title="Steps in 1 km by height">
        <DataTable
          minWidth={320}
          highlight={2}
          head={['Height', 'Step length', 'Steps in 1 km']}
          rows={BY_HEIGHT.map((r) => [`${r.h} cm (${ftIn(r.h)})`, `${r.cm} cm`, fmt(r.perKm)])}
        />
      </Section>

      <Section tone="white" width="narrow" title="How it works">
        <Prose>
          <p>
            <b>1. Step length from height.</b> A common estimate is that a walking step is about 0.415 × your height for men and
            0.413 × your height for women. The two are almost the same, so the calculator uses 0.414. At 170 cm that’s about{' '}
            {Math.round(S170 * 100)} cm per step.
          </p>
          <p>
            <b>2. Steps to km.</b> Steps × step length = distance. For example, 10,000 × {Math.round(S170 * 100) / 100} m ≈{' '}
            {fmt(KM_10K_170, 1)} km.
          </p>
          <p>
            <b>3. It’s an estimate.</b> Your real step length changes with pace (brisk steps are longer), slopes, crowds, shoes
            and tiredness. Running steps are much longer, so this calculator is for walking only.
          </p>
          <h3>Measure your own step length</h3>
          <p>
            For a closer number, walk a distance you know, such as 100 m on a running track or a measured stretch, at your normal
            pace and count your steps. Divide 100 by your steps: 140 steps means about 0.71 m per step. Do it twice and take the
            middle.
          </p>
        </Prose>
      </Section>

      <Section width="narrow" title="Count your steps and km in RepUp">
        <Prose>
          <p>
            RepUp is a free walking and running tracker. Pick Walk, tap Start and keep the screen on: it measures km with GPS, and
            counts steps with your phone’s motion sensor when one is available. If not, it estimates steps from the distance and
            shows them with a ~. You also see time, pace, a route map and a calorie estimate.
          </p>
          <p>
            RepUp counts steps only on a walk or run you start; it is not an all-day step counter. See the{' '}
            <A href="/walking-tracker-app">walking tracker app</A>, how to{' '}
            <A href="/track-steps-without-smartwatch">track steps without a smartwatch</A>, or work out your{' '}
            <A href="/running-pace-calculator">pace</A> if you run.
          </p>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="Keep the screen on">
            RepUp is a web app, so your phone pauses GPS when the screen turns off or you switch apps. Keep RepUp open while you
            walk, with the phone in your hand or an armband.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Know your km, not just your steps." body="Free walking and running tracker: GPS km, steps and your route. No ads." cta="Track my walk free" />
    </LandingShell>
  );
}
