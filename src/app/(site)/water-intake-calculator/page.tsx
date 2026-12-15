import { A, Callout, CtaBand, DataTable, FaqSection, LandingShell, Prose, Section, ShortAnswer } from '@/components/site/kit';
import { breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SiteNav } from '@/components/site/SiteChrome';
import { WaterIntakeTool } from '@/components/site/WaterIntakeTool';
import { fmt } from '@/lib/tools/units';
import { waterIntake, type WaterResult } from '@/lib/tools/water';

/**
 * /water-intake-calculator: weight + exercise + hot weather → litres a day and
 * 250 ml glasses, from a simple hedged rule of thumb (30–35 ml per kg, +0.5 L
 * per hour of exercise, +0.5 L on a hot day). Accent: sky #0284c7.
 * Main keywords: water intake calculator, how much water should I drink a day,
 * daily water intake by weight, water intake for 70 kg, glasses of water a day.
 */

const PATH = '/water-intake-calculator';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Water Intake Calculator: How Much Water a Day? | RepUp',
  description:
    'Free water intake calculator: litres and glasses a day from your weight, exercise and the weather. A simple guide, with tips for hot days and workouts.',
  keywords: ['water intake calculator', 'how much water should I drink a day', 'daily water intake by weight', 'water intake per kg', 'glasses of water a day', 'water intake for gym'],
});

const W = (kg: number, min = 0, hot = false) => waterIntake(kg, min, hot)!;
const show = (r: WaterResult) => (
  <>
    {fmt(r.litres, 1)} L<span className="block text-xs font-normal text-[#737373]">{r.glasses} glasses</span>
  </>
);

const WEIGHTS = [50, 60, 70, 80, 90, 100];
const W70 = W(70);
const W60 = W(60);

const FAQS: Faq[] = [
  {
    q: 'How much water should I drink a day?',
    a: `A simple rule of thumb is about 30–35 ml per kg of body weight from all drinks, plus more for exercise and hot weather. For 70 kg that’s about ${fmt(W70.low, 1)}–${fmt(W70.high, 1)} litres on a normal day. Thirst and pale-yellow urine are good everyday guides.`,
  },
  {
    q: 'How much water for a 60 kg person?',
    a: `About ${fmt(W60.litres, 1)} litres a day (${W60.glasses} glasses of 250 ml) on a normal day, by this rule of thumb. Add about half a litre for each hour of exercise and about half a litre more on a hot day.`,
  },
  {
    q: 'Is 8 glasses a day right?',
    a: 'Eight glasses (about 2 litres) is a popular round number and a fair starting point for many people. Your own need depends on your size, how active you are and the weather, which is what this calculator adds in.',
  },
  {
    q: 'Do tea, coffee and milk count?',
    a: 'Yes. Tea, coffee, milk, chaas, nimbu pani and soups are mostly water, so they count toward your fluids. Foods like fruit, curd and dal add some water too. Just don’t make sugary drinks your main source.',
  },
  {
    q: 'How much more should I drink when I exercise?',
    a: 'About half a litre extra for each hour of exercise is a common guide, more if you sweat a lot or it’s hot. For long or very sweaty sessions, a drink with salts, such as ORS, can help replace what you lose in sweat.',
  },
  {
    q: 'Can you drink too much water?',
    a: 'Yes, though it is rare. Drinking very large amounts in a short time can lower the salt level in your blood, which can be dangerous. Spread your water through the day and drink to thirst. If you have kidney, heart or liver problems, follow your doctor’s fluid advice.',
  },
];

export default function WaterIntakeCalculatorPage() {
  return (
    <LandingShell path={PATH} jsonLd={[faqLd(FAQS), breadcrumbLd(PATH, 'Water intake calculator')]}>
      <div className="border-b border-[#e5e5e5] bg-white">
        <SiteNav loginClass="text-[#404040] hover:text-[#0a0a0a]" ctaClass="bg-[#00c853] text-[#04140a] hover:bg-[#00b84f]" />
      </div>

      <section className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14">
        <p className="text-sm font-semibold tracking-wide text-[#0369a1] uppercase">Free tool</p>
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">How much water should you drink?</h1>
        <p className="text-lg leading-relaxed text-[#525252]">
          Type your weight and how many minutes you exercise, and pick the weather. You’ll see about how many litres, and how
          many 250 ml glasses, to drink in a day.
        </p>
        <WaterIntakeTool />
      </section>

      <ShortAnswer label="How much water a day?">
        <p>
          A simple guide is about 30–35 ml per kg of body weight from all drinks: roughly {fmt(W70.low, 1)}–{fmt(W70.high, 1)}{' '}
          litres for a 70 kg adult on a normal day. Add about half a litre for each hour of exercise and a bit more on a hot day.
          Thirst and pale-yellow urine are the best everyday guides.
        </p>
      </ShortAnswer>

      <Section tone="white" width="narrow" title="Water a day by body weight" intro="Litres from all drinks, and glasses of 250 ml.">
        <DataTable
          minWidth={360}
          highlight={1}
          head={['Weight', 'Normal day', '+ 1 hour of exercise', 'Hot day + 1 hour']}
          rows={WEIGHTS.map((w) => [`${w} kg`, show(W(w)), show(W(w, 60)), show(W(w, 60, true))])}
          caption="A rule of thumb, not a medical rule. Rounded to 0.1 litre."
        />
      </Section>

      <Section width="narrow" title="How it works">
        <Prose>
          <p>
            <b>1. Your weight.</b> A bigger body needs more water. The calculator starts from about 30–35 ml per kg a day and aims
            for the middle.
          </p>
          <p>
            <b>2. Exercise.</b> You lose water in sweat, so it adds about 0.5 litre for each hour of exercise (up to 5 hours).
          </p>
          <p>
            <b>3. Weather.</b> On a hot day it adds about 0.5 litre more. In a hot Indian summer, or if you sweat a lot, you may need
            more than that.
          </p>
          <p>
            <b>4. Glasses.</b> The total is turned into glasses of 250 ml, the same glass size as RepUp’s water tracker.
          </p>
          <h3>Simple signs you’re drinking enough</h3>
          <ul>
            <li>You rarely feel very thirsty.</li>
            <li>Your urine is pale yellow most of the day.</li>
            <li>Dark urine, a dry mouth, headache or feeling dizzy can mean you need more, especially after exercise or in the heat.</li>
          </ul>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="Health conditions come first">
            If you have kidney, heart or liver problems, or take medicine that affects fluids, your doctor may want you to drink a
            set amount, sometimes less. Follow their advice over any calculator.
          </Callout>
        </div>
      </Section>

      <Section tone="white" width="narrow" title="Count your glasses in RepUp">
        <Prose>
          <p>
            RepUp’s Food mode has a simple water counter: tap + for each 250 ml glass you drink, and it shows your glasses and litres
            for the day. The counter shows glasses out of 8 (about 2 litres); if the calculator gave you more, just keep tapping.
            You can also turn on reminders to drink water.
          </p>
          <p>
            The same free app counts calories in Indian food. Work out your daily calories with the{' '}
            <A href="/calorie-calculator">calorie calculator</A>, see the <A href="/calorie-counter-app">calorie counter app</A>, or
            read tips for <A href="/running-in-hot-weather">running in hot weather</A>.
          </p>
        </Prose>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Tap a glass, see your day." body="Free calorie counter and water tracker with Indian food. No ads." cta="Start tracking free" />
    </LandingShell>
  );
}
