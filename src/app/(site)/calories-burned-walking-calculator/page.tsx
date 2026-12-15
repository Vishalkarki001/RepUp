import { A, Callout, CtaBand, DataTable, FaqSection, LandingShell, Prose, Section, ShortAnswer } from '@/components/site/kit';
import { breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SiteNav } from '@/components/site/SiteChrome';
import { WalkingCaloriesTool } from '@/components/site/WalkingCaloriesTool';
import { stepLengthM, stepsToKm } from '@/lib/tools/steps';
import { fmt } from '@/lib/tools/units';
import { fmtMinutes, walkingCalories, walkMinutes, WALK_PACES } from '@/lib/tools/walking';

/**
 * /calories-burned-walking-calculator: body weight + time or distance + pace →
 * estimated kcal (MET × kg × hours, MET values from the Compendium of Physical
 * Activities). Accent: orange #ea580c.
 * Main keywords: calories burned walking, walking calorie calculator, calories
 * burned walking 1 km, calories burned in 30 minutes walk, 10000 steps calories.
 */

const PATH = '/calories-burned-walking-calculator';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Calories Burned Walking Calculator (kg, km, min) | RepUp',
  description:
    'Free walking calorie calculator: enter your weight, time or km and pace (slow, normal, brisk or uphill) to estimate the calories you burn on a walk.',
  keywords: ['calories burned walking', 'walking calorie calculator', 'calories burned walking calculator', 'calories burned in 30 minutes walk', 'calories burned walking 1 km', '10000 steps calories burned'],
});

const WEIGHTS = [50, 60, 70, 80, 90, 100];
const kcal30 = (w: number, id: (typeof WALK_PACES)[number]['id']) => walkingCalories(w, 30, id)!;

/** 10,000 steps at 170 cm, at a normal pace, for 70 kg: for the FAQ. */
const KM_10K = stepsToKm(10000, stepLengthM(170)!)!;
const MIN_10K = walkMinutes(KM_10K, 'normal')!;
const KCAL_10K = walkingCalories(70, MIN_10K, 'normal')!;

const FAQS: Faq[] = [
  {
    q: 'How many calories does a 30-minute walk burn?',
    a: `For a 70 kg person, roughly ${kcal30(70, 'slow')} kcal at a slow pace, ${kcal30(70, 'normal')} kcal at a normal pace and ${kcal30(70, 'brisk')} kcal walking briskly. Heavier people burn more, lighter people less.`,
  },
  {
    q: 'How many calories do 10,000 steps burn?',
    a: `It depends on your weight, height and pace. As a rough example, 10,000 steps is about ${fmt(KM_10K, 1)} km for someone 170 cm tall. At a normal pace that takes about ${fmtMinutes(MIN_10K)} and burns about ${fmt(KCAL_10K)} kcal for a 70 kg person.`,
  },
  {
    q: 'Does brisk walking burn more calories?',
    a: 'Yes, per minute. Walking faster or uphill takes more effort, so you burn more in the same time. Uphill walking (or a treadmill on an incline) burns noticeably more than walking on flat ground.',
  },
  {
    q: 'Why does my watch or app show a different number?',
    a: 'Every device and app uses its own formula, and some use heart rate too. All of them are estimates. Pick one, use it the same way each day, and watch the trend.',
  },
  {
    q: 'Is walking good for weight loss?',
    a: 'Walking burns energy, is easy on the joints and is simple to do every day, so it can help, especially together with sensible eating. What you eat usually makes the bigger difference to weight, so counting calories helps too.',
  },
  {
    q: 'What is a MET?',
    a: 'MET (metabolic equivalent) compares an activity with sitting still. Sitting is 1 MET; a normal walk is about 3.5 METs, so it uses about 3.5 times as much energy. Calories = MET × body weight in kg × hours.',
  },
];

export default function CaloriesBurnedWalkingPage() {
  return (
    <LandingShell path={PATH} jsonLd={[faqLd(FAQS), breadcrumbLd(PATH, 'Calories burned walking calculator')]}>
      <div className="border-b border-[#e5e5e5] bg-white">
        <SiteNav loginClass="text-[#404040] hover:text-[#0a0a0a]" ctaClass="bg-[#00c853] text-[#04140a] hover:bg-[#00b84f]" />
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14">
        <p className="text-sm font-semibold tracking-wide text-[#c2410c] uppercase">Free tool</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Calories burned walking calculator</h1>
        <p className="text-lg leading-relaxed text-[#525252]">
          Type your weight, how long or how far you walked, and your pace. You’ll see about how many calories the walk burned.
        </p>
        <WalkingCaloriesTool />
      </section>

      <ShortAnswer label="How many calories does walking burn?">
        <p>
          Roughly {walkingCalories(70, 60, 'normal')} kcal an hour for a 70 kg person walking at a normal pace (about 4.8 km/h), or
          about {kcal30(70, 'normal')} kcal in 30 minutes. Walking briskly or uphill burns more, a slow stroll less, and a heavier
          person burns more on the same walk.
        </p>
      </ShortAnswer>

      <Section tone="white" width="narrow" title="Calories burned in a 30-minute walk" intro="Estimated kcal by body weight and pace.">
        <DataTable
          minWidth={360}
          highlight={2}
          head={['Weight', ...WALK_PACES.map((p) => p.label)]}
          rows={WEIGHTS.map((w) => [`${w} kg`, ...WALK_PACES.map((p) => `~${kcal30(w, p.id)}`)])}
          caption="kcal, rounded to 5. For an hour, double it; for 15 minutes, halve it."
        />
      </Section>

      <Section width="narrow" title="How it works">
        <Prose>
          <p>
            The calculator uses a standard formula: <b>calories = MET × body weight (kg) × hours</b>. A MET compares an activity
            with sitting still (1 MET). The values below are the usual approximations from the Compendium of Physical Activities,
            a list researchers use to estimate the energy cost of activities.
          </p>
        </Prose>
        <div className="mt-6">
          <DataTable
            minWidth={320}
            head={['Pace', 'Typical speed', 'MET (about)']}
            rows={WALK_PACES.map((p) => [p.label, p.id === 'uphill' ? 'a steady climb' : `about ${fmt(p.kmh, 1)} km/h`, fmt(p.met, 1)])}
          />
        </div>
        <Prose className="mt-6">
          <p>
            When you enter a distance, the calculator first works out the time from the typical speed for your pace. The result
            includes the energy your body would use anyway at rest, so the extra burned by the walk itself is a little less.
          </p>
          <p>
            It’s an estimate. Real numbers change with fitness, terrain, heat, what you carry and how you walk. Use it to compare
            walks, not as an exact count.
          </p>
        </Prose>
      </Section>

      <Section tone="white" width="narrow" title="Walk calories in RepUp">
        <Prose>
          <p>
            RepUp is a free walking and running tracker. Pick Walk, tap Start and keep the screen on: it records GPS km, time, pace,
            steps and your route, and shows a calorie estimate for every walk based on distance and your body weight, marked with a
            ~ because it’s an estimate. The app counts only the extra calories the walk burns (about 0.5 kcal per kg per km), the
            same as the “extra” number in the calculator above, because that’s the part to set against your food for the day.
          </p>
          <p>
            See the <A href="/walking-tracker-app">walking tracker app</A>, turn your steps into km with the{' '}
            <A href="/steps-to-km-calculator">steps to km calculator</A>, or read about{' '}
            <A href="/running-for-weight-loss">running for weight loss</A>. Counting food too? Try the{' '}
            <A href="/calorie-counter-app">calorie counter</A>.
          </p>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="Start easy">
            New to exercise? Begin with short, easy walks and build up. Drink water in hot weather. If you have a heart condition,
            chest pain, joint problems, diabetes or high blood pressure, or you’re pregnant, check with a doctor first.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Every walk, every km, tracked." body="Free walking and running tracker: GPS km, steps and calories (~). No ads." cta="Track my walk free" />
    </LandingShell>
  );
}
