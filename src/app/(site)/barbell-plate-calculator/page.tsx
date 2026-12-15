import { A, Callout, CtaBand, DataTable, FaqSection, LandingShell, Prose, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { PlateCalculatorTool } from '@/components/site/PlateCalculatorTool';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SiteNav } from '@/components/site/SiteChrome';
import { platesPerSide } from '@/lib/plates';

/**
 * /barbell-plate-calculator: total weight + bar (kg or lb) → plates on each side,
 * with a bar drawing, how to load a bar safely and a table of common loads.
 * Same maths as the Plates button in the RepUp workout screen (lib/plates).
 * Main keywords: plate calculator, barbell plate calculator kg, how many plates
 * on each side, plate loading calculator.
 */

const PATH = '/barbell-plate-calculator';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Barbell Plate Calculator (kg & lb): Plates Per Side | RepUp',
  description:
    'Free barbell plate calculator: type the total weight and bar (20, 15 or 10 kg) and see how many plates go on each side, with a picture of the loaded bar.',
  keywords: [
    'plate calculator',
    'barbell plate calculator kg',
    'how many plates on each side',
    'plate loading calculator',
    'barbell weight calculator',
    'olympic bar weight',
  ],
});

/** Same plates as the in-app calculator (components/PlateCalculator.tsx). */
const KG_PLATES = [25, 20, 15, 10, 5, 2.5, 1.25];
const LB_PLATES = [45, 35, 25, 10, 5, 2.5];

const w = (n: number) => String(Math.round(n * 100) / 100);
const side = (plates: number[]) => (plates.length ? plates.map(w).join(' + ') : 'No plates');

/** Common loads, worked out with the same function the calculator uses. */
const KG_TABLE = Array.from({ length: 11 }, (_, i) => 40 + i * 10).map((t) => ({ t, ...platesPerSide(t, 20, KG_PLATES) }));
const LB_TABLE = [95, 135, 185, 225, 275, 315].map((t) => ({ t, ...platesPerSide(t, 45, LB_PLATES) }));

const EX = platesPerSide(100, 20, KG_PLATES);
const EX_SIDE = (100 - 20) / 2;
const ODD = platesPerSide(101, 20, KG_PLATES);
const SMALL = platesPerSide(102.5, 20, KG_PLATES);
const LB225 = platesPerSide(225, 45, LB_PLATES);

const FAQS: Faq[] = [
  {
    q: 'How do I work out how many plates go on each side?',
    a: `Take the bar weight off the total, then halve what is left: that is the weight for each side. Fill it with the biggest plates first. For 100 kg on a 20 kg bar: (100 − 20) ÷ 2 = ${EX_SIDE} kg a side, which is ${side(EX.plates)} kg.`,
  },
  {
    q: 'How much does an Olympic bar weigh?',
    a: 'A men’s Olympic bar weighs 20 kg and a women’s Olympic bar weighs 15 kg. Gyms that use pounds have 45 lb and 35 lb bars. Many gyms also have lighter or shorter bars, so if the bar isn’t marked, ask the gym staff before you count it.',
  },
  {
    q: 'What if my gym has no 1.25 kg plates?',
    a: `Then the smallest plate is 2.5 kg, so the smallest jump is 5 kg on the bar (2.5 kg each side). For example, ${w(102.5)} kg needs ${side(SMALL.plates)} kg a side; without 1.25 kg plates, lift 100 kg or 105 kg instead.`,
  },
  {
    q: 'What if the exact weight can’t be made?',
    a: `The calculator shows the closest weight below your number and tells you so. For example, 101 kg on a 20 kg bar can’t be made with normal plates, so it shows ${w(ODD.loaded)} kg (${side(ODD.plates)} kg a side).`,
  },
  {
    q: 'Do collars count in the weight?',
    a: 'Light spring clips and plastic collars weigh very little, so most people don’t count them. Competition collars weigh 2.5 kg each, so with a pair on, add 5 kg to the total.',
  },
  {
    q: 'Does it work in pounds?',
    a: `Yes. Tap lb and pick a 45, 35 or 25 lb bar. It uses 45, 35, 25, 10, 5 and 2.5 lb plates. For example, 225 lb on a 45 lb bar is ${side(LB225.plates)} lb on each side.`,
  },
  {
    q: 'Which plates should go on first?',
    a: 'The biggest ones, pushed right up against the inside of the sleeve, then smaller plates outside them, then a collar. Heavy plates close to the middle keep the bar steady and easy to load.',
  },
  {
    q: 'Is the plate calculator in the RepUp app too?',
    a: 'Yes. In a workout, barbell exercises have a Plates button. It opens the same calculator with the weight of your next set filled in, in kg or lb. RepUp is free, with no ads and no subscription.',
  },
];

const HOW = [
  { name: 'Pick kg or lb', text: 'Tap kg or lb at the top of the calculator.' },
  { name: 'Type the total weight', text: 'Type the full weight you want to lift, bar included, for example 100 kg.' },
  { name: 'Pick the bar', text: 'Choose the bar you are using: 20, 15 or 10 kg (45, 35 or 25 lb).' },
  { name: 'Load each side', text: 'Put the plates shown on each side of the bar, biggest first, then add a collar.' },
];

const LOAD_STEPS = [
  {
    title: 'Biggest plates inside',
    body: 'Slide the heaviest plate on first, right up against the inner collar of the sleeve. Smaller plates go outside it.',
  },
  {
    title: 'Load both sides evenly',
    body: 'Add plates one side, then the other, so a bar in a rack doesn’t tip. Unload the same way, small plates first.',
  },
  {
    title: 'Collars on, every time',
    body: 'Clip a collar tight against the last plate on both sides. Plates that slide during a set can throw you off balance.',
  },
];

export default function BarbellPlateCalculatorPage() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free gym workout tracker with a built-in barbell plate calculator: log sets, reps and kg, and see last time.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Barbell plate calculator'),
        howToLd('How to use the barbell plate calculator', HOW),
      ]}
    >
      <div className="border-b border-[#e5e5e5] bg-white">
        <SiteNav loginClass="text-[#404040] hover:text-[#0a0a0a]" ctaClass="bg-[#00c853] text-[#04140a] hover:bg-[#00b84f]" />
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14">
        <p className="text-sm font-semibold tracking-wide text-[#047a3a] uppercase">Free tool</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Barbell plate calculator (kg &amp; lb)</h1>
        <p className="text-lg leading-relaxed text-[#525252]">
          Type the total weight you want to lift and pick your bar. You’ll see how many plates go on each side, biggest first, and
          a picture of the loaded bar. No maths between sets.
        </p>
        <PlateCalculatorTool />
      </section>

      <ShortAnswer label="How many plates on each side?">
        <p>
          Take the bar off the total and halve the rest: that’s the weight for each side. Fill it with the biggest plates first. For
          100 kg on a 20 kg Olympic bar: (100 − 20) ÷ 2 = {EX_SIDE} kg a side, which is one {w(EX.plates[0])} kg and one{' '}
          {w(EX.plates[1])} kg plate on each side.
        </p>
      </ShortAnswer>

      <Section tone="white" width="narrow" title="How to load a barbell safely">
        <Steps cols={3} steps={LOAD_STEPS} />
        <div className="mt-8">
          <Callout title="Check the bar first">
            Not every bar is 20 kg. A women’s Olympic bar is 15 kg, and many gyms have lighter bars too. If it isn’t marked, ask the
            gym staff, then pick the right bar in the calculator.
          </Callout>
        </div>
      </Section>

      <Section width="narrow" title="Plates per side for common weights" intro="Worked out with the same calculator, biggest plates first.">
        <div className="flex flex-col gap-8">
          <DataTable
            minWidth={320}
            highlight={1}
            head={['Total weight', 'Each side (20 kg bar)', 'Weight per side']}
            rows={KG_TABLE.map((r) => [`${r.t} kg`, side(r.plates), `${w((r.loaded - 20) / 2)} kg`])}
            caption="Plates of 25, 20, 15, 10, 5, 2.5 and 1.25 kg. Your gym may load the same weight a different way, for example 20 + 5 instead of 25."
          />
          <DataTable
            minWidth={320}
            highlight={1}
            head={['Total weight', 'Each side (45 lb bar)', 'Weight per side']}
            rows={LB_TABLE.map((r) => [`${r.t} lb`, side(r.plates), `${w((r.loaded - 45) / 2)} lb`])}
            caption="Plates of 45, 35, 25, 10, 5 and 2.5 lb."
          />
        </div>
      </Section>

      <Section tone="white" width="narrow" title="The same calculator, inside your workout">
        <Prose>
          <p>
            RepUp is a free gym workout tracker. When you log a barbell exercise, tap <b>Plates</b> and the plate calculator opens with
            the weight of your next set already filled in, in kg or lb. Load the bar, do the set, tick it off.
          </p>
          <p>
            It logs your sets, reps and kg, shows what you lifted last time, and works offline in the gym. No ads, no subscription.
            Find your working weights with the <A href="/one-rep-max-calculator">1 rep max calculator</A>, and see how to add weight
            week by week with the <A href="/progressive-overload-tracker">progressive overload tracker</A>.
          </p>
        </Prose>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Load the bar, log the set, beat last time." body="Free gym workout tracker with a built-in plate calculator. No ads." cta="Start tracking free" />
    </LandingShell>
  );
}
