import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /macro-tracker-app: macro tracking in RepUp's food mode. Claims from
 * FOOD_FACTS (src/lib/site.ts) and src/lib/food/core.ts (SPLIT_PRESETS,
 * gramsFromSplit, goalFor, believable) and FoodScreens (7-day averages,
 * days on target ±10%). Food numbers from RepUp's own list. Main keywords:
 * macro tracker app, macro counter free, track carbs protein fat, IIFYM app India.
 */

const PATH = '/macro-tracker-app';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Macro Tracker App: Track Protein, Carbs and Fat, Free | RepUp',
  description:
    'Free macro tracker for Indian food. Set calories and a protein / carbs / fat split, RepUp works out the grams, then tracks each macro by meal, day and week.',
  keywords: [
    'macro tracker app',
    'macro counter free',
    'track carbs protein fat',
    'IIFYM app India',
    'macros tracker for Indian food',
    'carb counter app India',
    'macro split calculator and tracker',
    'protein carbs fat tracker app',
    'flexible dieting app',
    'macros kaise track kare',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Can I set my own macro split?',
    a: 'Yes. Type your daily calories, then set protein, carbs and fat in % (in 5% steps, or type any number) until they add up to 100. RepUp shows the grams for each one before you save.',
  },
  {
    q: 'What macro split should I start with?',
    a: 'RepUp offers three ready-made splits: Balanced 25 / 50 / 25, High protein 35 / 40 / 25 and Low carb 35 / 25 / 40 (protein / carbs / fat). If you’re unsure, let RepUp work out a target from your age, height, weight and activity instead.',
  },
  {
    q: 'How are grams worked out from percentages?',
    a: 'Protein and carbs have 4 kcal per gram and fat has 9. So 25% of 2,000 kcal is 500 kcal, which is 125 g of protein or carbs, or about 56 g of fat.',
  },
  {
    q: 'Is RepUp good for IIFYM?',
    a: 'Yes, if IIFYM means eating what you like while hitting daily protein, carbs and fat. You log any food, including packets by barcode, and watch three macro bars fill against your targets.',
  },
  {
    q: 'Why do macros differ between apps?',
    a: 'Different sources, recipes and raw vs cooked weights. RepUp uses IFCT, the Indian Nutrient Databank, USDA and pack labels, and rejects any food whose calories don’t match its protein, carbs and fat.',
  },
  {
    q: 'Can I have different macros on gym days and rest days?',
    a: 'No. RepUp keeps one daily target for every day. You can change it any time, but it isn’t set per weekday.',
  },
];

const STEPS = [
  { title: 'Set the target', body: 'Let RepUp work it out from your body and goal, or type calories and a protein / carbs / fat split in %.' },
  { title: 'Log meals', body: 'Search, scan a barcode or take a photo. Each food shows its protein, carbs and fat for the amount.' },
  { title: 'Read the bars', body: 'Three bars fill toward your gram targets. Progress shows your average macros for the last 7 days.' },
];

export default function MacroTrackerAppPage() {
  return (
    <LandingShell
      path={PATH}
      accent="teal"
      jsonLd={[
        appLd('Free macro tracker with Indian food: set calories and a protein, carbs and fat split in %, see grams, and track each macro by meal, day and week.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Macro tracker app'),
        howToLd('How to track macros with RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        variant="light"
        kicker="Macro tracker · protein, carbs, fat · free"
        title={
          <>
            Track protein, carbs and fat <Hl variant="light">in the food you already eat.</Hl>
          </>
        }
        intro="Set your calories and a protein / carbs / fat split, and RepUp turns it into grams. Log roti, rice, dal or a packet, and three bars show how far each macro has got today."
        cta="Set my macros"
        secondary={{ href: '#split', label: 'See the splits' }}
        bullets={['Calories + % split, grams worked out', 'Three ready-made splits', 'Every food checked: 4 / 4 / 9']}
        mock={<PhoneMock screen="food" theme="light" />}
      />

      <ShortAnswer label="What does a macro tracker do?">
        It counts the three macronutrients in what you eat: protein, carbohydrates and fat. In RepUp you set a daily calorie target and a %
        split, the app turns that into grams, and every food you log adds to three bars. That is all IIFYM needs: any food, as long as the
        day fits.
      </ShortAnswer>

      <Section
        id="split"
        tone="white"
        kicker="Your target"
        title="How many grams of protein, carbs and fat is my macro split?"
        intro="Pick a ready-made split or type your own %. Here is what each one means at 2,000 kcal a day."
      >
        <DataTable
          head={['Split in RepUp', 'Protein / carbs / fat', 'Protein', 'Carbs', 'Fat']}
          highlight={2}
          rows={[
            ['Balanced', '25 / 50 / 25 %', '125 g', '250 g', '56 g'],
            ['High protein', '35 / 40 / 25 %', '175 g', '200 g', '56 g'],
            ['Low carb', '35 / 25 / 40 %', '175 g', '125 g', '89 g'],
          ]}
          caption="Grams = kcal × % ÷ 4 for protein and carbs, ÷ 9 for fat. Example: 2,000 × 40% ÷ 9 = 88.9, shown as 89 g."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Don’t know your calories? Let RepUp work them out (Mifflin–St Jeor) from your age, height, weight, sex and activity. It then sets
          protein from your body weight (2 g per kg to lose fat, 1.6 g per kg otherwise), fat at 25% of calories, and carbs get the rest. Or
          start with the free <A href="/calorie-calculator">calorie calculator</A>.
        </p>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">Track macros in three steps</h2>
        <Steps steps={STEPS} />
      </section>

      <Section
        tone="dark"
        kicker="The 4 / 4 / 9 check"
        title="Every food’s macros have to add up"
        intro="A gram of protein is 4 kcal, a gram of carbs is 4 kcal, a gram of fat is 9 kcal. RepUp checks every food in its list against that, so a typo in a database can’t quietly wreck your day."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['4', 'kcal per gram of protein'],
            ['4', 'kcal per gram of carbs'],
            ['9', 'kcal per gram of fat'],
          ].map(([n, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-5xl font-semibold text-[color:var(--ac-bright,#4dff99)] tabular-nums">{n}</p>
              <p className="mt-2 text-white/70">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid max-w-3xl gap-4 text-[17px] leading-relaxed text-white/75">
          <p>
            Paneer in RepUp’s list, per 100 g: 18.3 g protein, 1.2 g carbs, 20.8 g fat. That is 73.2 + 4.8 + 187.2 = 265.2 kcal, and the list
            says 265. Dal tadka: 6 × 4 + 15 × 4 + 4.6 × 9 = 125.4, listed as 125.
          </p>
          <p>
            A pack someone types in from a label goes through the same check before it is shared. Numbers that are far off, usually from mixing
            per serving and per 100 g, are not saved.
          </p>
        </div>
      </Section>

      <Section title="What you see, day and week" intro="Macros sit next to calories everywhere, so you don’t switch screens to find them.">
        <Cards
          items={[
            { tag: 'Today', title: 'Three macro bars', body: 'Protein, carbs and fat as eaten / target in grams. A bar changes colour once you go over.' },
            { tag: 'Each food', title: 'P · C · F on every row', body: 'Every logged food shows its protein, carbs and fat, so you see what the paratha did.' },
            { tag: 'Each meal', title: 'Meal totals', body: 'Breakfast, lunch, dinner and snacks each show their own kcal.' },
            { tag: 'This week', title: 'Average macros a day', body: 'Last 7 days, counting only the days you logged, next to your targets.' },
            { tag: 'This week', title: 'Days on target', body: 'How many days you were within 10% of your calorie target, plus your logging streak.' },
            { tag: 'Extra', title: 'All nutrients', body: 'Tap the calories card for fibre, sugar, saturated fat, sodium, iron, vitamins and more.' },
          ]}
        />
      </Section>

      <section className="mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6">
        <Callout tone="note" title="Where the numbers can drift">
          Home-cooked dishes are typical recipes (marked ~), so a heavy hand with oil shifts the fat. Pick less, normal or extra oil when you
          log, and read <A href="/blog/why-calorie-apps-show-different-numbers">why two calorie apps show different numbers for the same dal</A>.
          Protein is the macro most people care about: the <A href="/protein-tracker-app">protein tracker</A> page shows a full high-protein
          Indian day. Packets? <A href="/barcode-calorie-scanner">Scan the barcode</A>.
        </Callout>
      </section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Pick a split. Log lunch. See the grams." body="Free macro tracking, no ads, no paid tier." cta="Set my macros" />
    </LandingShell>
  );
}
