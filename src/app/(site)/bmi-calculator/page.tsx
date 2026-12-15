import { BmiCalculatorTool } from '@/components/site/BmiCalculatorTool';
import { A, Callout, CtaBand, DataTable, FaqSection, LandingShell, Prose, Section, ShortAnswer } from '@/components/site/kit';
import { breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SiteNav } from '@/components/site/SiteChrome';
import { bmi, healthyWeightRange } from '@/lib/tools/bmi';
import { cmToFtIn } from '@/lib/tools/units';

/**
 * /bmi-calculator: BMI from height (cm or ft + in) and weight (kg), with the WHO
 * categories and the lower Asian / Indian cut-offs, the healthy weight range for
 * a height, and what BMI can't tell you. Accent: blue #2563eb.
 * Main keywords: BMI calculator, BMI calculator India, BMI in kg and feet,
 * healthy weight for my height, normal BMI for Indian, body mass index.
 */

const PATH = '/bmi-calculator';

export const metadata = landingMetadata({
  path: PATH,
  title: 'BMI Calculator (kg, cm or feet) with Indian Cut-offs | RepUp',
  description:
    'Free BMI calculator for adults: height in cm or feet, weight in kg. See your BMI, WHO and Asian Indian categories, and the healthy weight for your height.',
  keywords: ['BMI calculator', 'BMI calculator India', 'BMI calculator kg and feet', 'healthy weight for my height', 'normal BMI for Indian', 'body mass index calculator', 'ideal weight calculator'],
});

const ftIn = (cm: number) => {
  const { ft, inch } = cmToFtIn(Math.round(cm / 2.54) * 2.54);
  return `${ft}′${Math.round(inch)}″`;
};

const CATEGORIES = [
  ['Underweight', 'below 18.5', 'below 18.5'],
  ['Healthy weight', '18.5 – 24.9', '18.5 – 22.9'],
  ['Overweight', '25 – 29.9', '23 – 24.9'],
  ['Obese', '30 and above', '25 and above'],
];

const HEIGHTS = [150, 155, 160, 165, 170, 175, 180, 185];
const RANGES = HEIGHTS.map((h) => ({ h, who: healthyWeightRange(h, 'who')!, asian: healthyWeightRange(h, 'asian')! }));
const EXAMPLE = bmi(65, 165)!;

const FAQS: Faq[] = [
  {
    q: 'What is a normal BMI?',
    a: 'For adults, the World Health Organization calls 18.5 to 24.9 a healthy BMI, 25 to 29.9 overweight and 30 or more obese. Many Indian guidelines use lower cut-offs for Asian Indians: overweight from 23 and obese from 25.',
  },
  {
    q: 'Why are the cut-offs lower for Indians?',
    a: 'Studies have found that many South Asians carry more body fat, especially around the belly, at the same BMI, and health risks such as type 2 diabetes can start at a lower BMI. That is why many Indian doctors use 23 and 25 instead of 25 and 30. Ask your doctor which one they use for you.',
  },
  {
    q: 'How do I calculate BMI with feet and inches?',
    a: 'Switch the height box to ft + in and type, for example, 5 ft 6 in. The calculator turns it into cm for you (1 inch = 2.54 cm). Weight stays in kg.',
  },
  {
    q: 'Is BMI accurate for people who lift weights?',
    a: 'Not always. BMI only looks at weight and height, so a muscular person can show as overweight without having much fat. Waist size, how your clothes fit and progress photos tell you more.',
  },
  {
    q: 'Can children or pregnant women use this BMI calculator?',
    a: 'No. It’s for adults 18 and over. Children and teens are checked with growth charts for their age and sex, and BMI isn’t used the normal way in pregnancy. Ask a doctor instead.',
  },
  {
    q: 'My BMI is high. What should I do?',
    a: 'Don’t panic: BMI is a quick check, not a diagnosis. Talk to a doctor, especially if you have other health concerns. Small steady changes help most people: regular walks or workouts, more protein and vegetables, and keeping an eye on calories.',
  },
];

export default function BmiCalculatorPage() {
  return (
    <LandingShell path={PATH} jsonLd={[faqLd(FAQS), breadcrumbLd(PATH, 'BMI calculator')]}>
      <div className="border-b border-[#e5e5e5] bg-white">
        <SiteNav loginClass="text-[#404040] hover:text-[#0a0a0a]" ctaClass="bg-[#00c853] text-[#04140a] hover:bg-[#00b84f]" />
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14">
        <p className="text-sm font-semibold tracking-wide text-[#1d4ed8] uppercase">Free tool</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">BMI calculator</h1>
        <p className="text-lg leading-relaxed text-[#525252]">
          Type your height (cm, or feet and inches) and weight in kg. You’ll see your BMI, what it means by the WHO and the Asian
          Indian cut-offs, and the healthy weight range for your height. For adults 18 and over.
        </p>
        <BmiCalculatorTool />
      </section>

      <ShortAnswer label="What is a healthy BMI?">
        <p>
          For adults, the WHO calls a BMI of 18.5 to 24.9 healthy. Many Indian guidelines use lower cut-offs for Asian Indians:
          overweight from 23 and obese from 25, because health risks can start at a lower BMI. BMI is a quick check, not a
          diagnosis.
        </p>
      </ShortAnswer>

      <Section tone="white" width="narrow" title="BMI categories for adults">
        <DataTable
          minWidth={320}
          highlight={2}
          head={['Category', 'WHO', 'Asian / Indian']}
          rows={CATEGORIES}
          caption="BMI in kg/m². The Asian / Indian column shows the lower cut-offs many Indian guidelines use."
        />
      </Section>

      <Section width="narrow" title="Healthy weight for your height" intro="The weights that keep BMI in the healthy band. A guide, not a target you must hit.">
        <DataTable
          minWidth={320}
          head={['Height', 'WHO (18.5–24.9)', 'Asian / Indian (18.5–22.9)']}
          rows={RANGES.map((r) => [`${r.h} cm (${ftIn(r.h)})`, `${r.who.low}–${r.who.high} kg`, `${r.asian.low}–${r.asian.high} kg`])}
        />
      </Section>

      <Section tone="white" width="narrow" title="How BMI is worked out">
        <Prose>
          <p>
            BMI (body mass index) = weight in kg ÷ (height in metres × height in metres). For someone 165 cm tall weighing 65 kg:
            65 ÷ (1.65 × 1.65) = <b>{EXAMPLE.toFixed(1)}</b>. By WHO categories that’s a healthy weight; by the Asian Indian
            cut-offs it’s overweight.
          </p>
          <h3>What BMI can’t tell you</h3>
          <ul>
            <li>
              <b>Muscle.</b> BMI can’t tell muscle from fat. People who lift weights can read as overweight while being lean.
            </li>
            <li>
              <b>Where your fat is.</b> Fat around the belly matters more for health, so many doctors also check waist size.
            </li>
            <li>
              <b>Age.</b> In older adults BMI may miss muscle loss, and doctors may read it differently.
            </li>
            <li>
              <b>Pregnancy.</b> BMI isn’t used the normal way during pregnancy.
            </li>
            <li>
              <b>Children and teens.</b> Under 18, BMI is compared with growth charts for age and sex, not these adult cut-offs.
            </li>
          </ul>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="A screening number, not a diagnosis">
            BMI is a quick first check. If you’re worried about your weight or health, or you have a condition such as diabetes,
            high blood pressure or a heart problem, talk to a doctor.
          </Callout>
        </div>
      </Section>

      <Section width="narrow" title="Change your number, one day at a time">
        <Prose>
          <p>
            RepUp is a free fitness app with a body-weight log and chart, so you can see the trend instead of one day’s number. Its
            Food mode counts calories in Indian food (roti, dal, rice, sabzi and about 1,000 more), with protein, carbs and fat.
          </p>
          <p>
            Work out your daily calories with the <A href="/calorie-calculator">calorie calculator</A>, your protein with the{' '}
            <A href="/protein-calculator">protein calculator</A>, and see the{' '}
            <A href="/weight-loss-workout-tracker">weight loss workout tracker</A> for workouts that help.
          </p>
        </Prose>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="See the trend, not just today’s number." body="Free body-weight log, calorie counter and workout tracker. No ads." cta="Start tracking free" />
    </LandingShell>
  );
}
