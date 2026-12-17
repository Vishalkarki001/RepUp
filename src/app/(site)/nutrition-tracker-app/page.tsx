import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /nutrition-tracker-app: the day's nutrients in RepUp (tap the calories card).
 * Claims only from FOOD_FACTS (src/lib/site.ts); the Daily Values are NUTRIENTS in
 * src/lib/food/core.ts; per-food values are src/lib/food/curated-micro.json scaled to
 * RepUp's servings, and the sample day was summed the same way the app does (sumMicro).
 * Main keywords: nutrition tracker app, vitamin and mineral tracker, micronutrient
 * tracker, iron calcium fibre tracker India.
 */

const PATH = '/nutrition-tracker-app';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Nutrition Tracker App: Vitamins, Iron, Calcium, Fibre | RepUp',
  description:
    'A free nutrition tracker app for Indian food: fibre, iron, calcium, folate, vitamins A and C and 7 more nutrients with % Daily Value, plus calories and protein.',
  keywords: [
    'nutrition tracker app',
    'vitamin and mineral tracker',
    'micronutrient tracker',
    'iron calcium fibre tracker India',
    'track vitamins in food app',
    'daily value percentage tracker',
    'fibre intake tracker',
    'iron rich Indian food tracker',
    'sodium intake tracker app',
    'free nutrient tracker India',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Does RepUp track vitamins and minerals?',
    a: 'Yes. For any day it adds up fibre, sugar, saturated fat, cholesterol, sodium, potassium, calcium, iron, magnesium, zinc, vitamins A and C, and folate, with % Daily Value. Tap the calories card in Food mode to see them.',
  },
  {
    q: 'What does % Daily Value mean?',
    a: 'It’s the share of the US FDA Daily Value used on food labels, set for a 2,000 kcal diet. Iron’s Daily Value is 18 mg, so 9 mg of iron in a day shows as 50%.',
  },
  {
    q: 'Why does a nutrient say “From 8 of 9 foods”?',
    a: 'Not every food’s source measured every nutrient. RepUp only adds values that were measured and tells you how many of the day’s foods were counted, so the real total can be higher than shown.',
  },
  {
    q: 'Which Indian foods are high in iron?',
    a: 'In RepUp’s food list, 1 katori of palak paneer has about 5.3 mg (30% of the Daily Value), 1 katori of rajma 3.1 mg, 100 g of boiled chickpeas 2.9 mg and a handful of dry soya chunks 2.3 mg.',
  },
  {
    q: 'Can I use it to manage a deficiency or a medical diet?',
    a: 'No. The % Daily Value is a general label number, not your personal need, and some foods have missing values. If a doctor is treating you for low iron or anything else, follow their advice.',
  },
  {
    q: 'Is the nutrition tracker free?',
    a: 'Yes. It’s part of RepUp’s free Food mode, with no ads and no paid tier, on Android, iPhone and laptop.',
  },
];

const STEPS = [
  { title: 'Log the day as usual', body: 'Search, barcode or a food photo. Nothing extra to enter: nutrients come with the food.' },
  { title: 'Tap the calories card', body: 'It’s in the Food diary for that day, and opens everything you ate.' },
  { title: 'Read calories and macros', body: 'Kcal eaten and left, protein, carbs and fat in grams and % of calories, and kcal per meal.' },
  { title: 'Scroll to other nutrients', body: 'Each nutrient with its amount, % Daily Value and a bar, plus a note when some foods had no data.' },
];

const NUTRIENT_ROWS: [string, string, string][] = [
  ['Fibre', 'g', '28 g'],
  ['Sugar (total)', 'g', 'No Daily Value'],
  ['Saturated fat', 'g', '20 g'],
  ['Cholesterol', 'mg', '300 mg'],
  ['Sodium', 'mg', '2,300 mg'],
  ['Potassium', 'mg', '4,700 mg'],
  ['Calcium', 'mg', '1,300 mg'],
  ['Iron', 'mg', '18 mg'],
  ['Magnesium', 'mg', '420 mg'],
  ['Zinc', 'mg', '11 mg'],
  ['Vitamin A', 'µg', '900 µg'],
  ['Vitamin C', 'mg', '90 mg'],
  ['Folate', 'µg', '400 µg'],
];

const FOOD_ROWS: [string, string, string, string, string][] = [
  ['Palak paneer, 1 katori (150 g)', '5.3 mg · 30%', '327 mg · 25%', '5.5 g · 20%', '59 mg · 65%'],
  ['Rajma curry, 1 katori (150 g)', '3.1 mg · 17%', '65 mg · 5%', '7.9 g · 28%', '18 mg · 20%'],
  ['Chickpeas, boiled (100 g)', '2.9 mg · 16%', '49 mg · 4%', '7.6 g · 27%', '1.3 mg · 1%'],
  ['Soya chunks, dry, 1 handful (25 g)', '2.3 mg · 13%', '60 mg · 5%', '4.4 g · 16%', '0'],
  ['Roti, 1 (40 g)', '1.2 mg · 7%', '9 mg · 1%', '3.3 g · 12%', '0'],
  ['Toned milk, 1 glass (250 ml)', '0.05 mg · 0%', '300 mg · 23%', '0', '0.5 mg · 1%'],
  ['Curd / dahi, 1 katori (150 g)', '0.07 mg · 0%', '182 mg · 14%', '0', '0.8 mg · 1%'],
  ['Guava, 1 medium (100 g)', '0.3 mg · 1%', '18 mg · 1%', '5.4 g · 19%', '228 mg · 253%'],
];

const DAY_ROWS: [string, string, string, string][] = [
  ['Fibre', '38.3 g', '137%', '8 of 9'],
  ['Iron', '16.8 mg', '93%', '8 of 9'],
  ['Calcium', '974 mg', '75%', '8 of 9'],
  ['Vitamin C', '319 mg', '354%', '8 of 9'],
  ['Folate', '531 µg', '133%', '8 of 9'],
  ['Sodium', '1,859 mg', '81%', '8 of 9'],
  ['Vitamin A', '209 µg', '23%', '3 of 9'],
];

export default function NutritionTrackerAppPage() {
  return (
    <LandingShell
      path={PATH}
      accent="blue"
      jsonLd={[
        appLd('Free nutrition tracker with Indian food: fibre, iron, calcium, folate, vitamins A and C and more for each day, with % Daily Value, plus calories and macros.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Nutrition tracker app'),
        howToLd('How to see your vitamins and minerals for a day in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Vitamins · minerals · fibre · free"
        title={
          <>
            A nutrition tracker app that counts <Hl>more than calories.</Hl>
          </>
        }
        intro="Iron from your rajma, calcium from your dahi, vitamin C from one guava. Log food the normal way and RepUp adds up 13 nutrients for the day, each next to its Daily Value."
        secondary={{ href: '#nutrients', label: 'See the 13 nutrients' }}
        bullets={['% Daily Value', 'Indian food', 'Says when data is missing']}
        mock={<PhoneMock screen="food" />}
      />

      <ShortAnswer label="What does a nutrition tracker app track?">
        Calories and protein, carbs and fat, plus the nutrients a food label lists: fibre, sugar, saturated fat, cholesterol, sodium,
        potassium, calcium, iron, magnesium, zinc, vitamins A and C, and folate. RepUp shows each day’s total as an amount and a % of
        the Daily Value, and says how many of your foods had data for it.
      </ShortAnswer>

      <Section
        id="nutrients"
        tone="white"
        kicker="The list"
        title="Which nutrients does RepUp track?"
        intro="Thirteen, on top of calories and macros. The % uses the US FDA Daily Values printed on food labels, set for a 2,000 kcal diet."
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
          <DataTable head={['Nutrient', 'Unit', 'Daily Value (100%)']} highlight={2} rows={NUTRIENT_ROWS} minWidth={360} />
          <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
            <p>
              The numbers come from USDA FoodData Central, the Indian Nutrient Databank and pack labels. A packet scanned by barcode brings the
              nutrients its Open Food Facts entry lists, if it has any.
            </p>
            <p>
              Quick adds only carry calories, so they don’t count towards any nutrient. Home-cooked dishes are estimates, the same as their
              calories.
            </p>
            <Callout title="One number per day, not per meal">
              The nutrient list is for the whole day. Calories are also split by meal, so you can see if dinner is half your day.
            </Callout>
          </div>
        </div>
      </Section>

      <Section
        kicker="Per serving"
        title="Iron, calcium, fibre and vitamin C in everyday Indian food"
        intro="What a normal serving gives you, with the % of the Daily Value. These are the values RepUp uses when you log them."
      >
        <DataTable
          head={['Food', 'Iron', 'Calcium', 'Fibre', 'Vitamin C']}
          rows={FOOD_ROWS}
          minWidth={720}
          caption="From RepUp’s food list (USDA and Indian Nutrient Databank values), scaled to the serving. % of US FDA Daily Value, rounded."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Calories and protein for these and 100+ more are in the <A href="/calories">Indian food calorie chart</A>. For the protein side,
          see <A href="/blog/protein-per-100-calories-indian-foods">protein per 100 calories</A>.
        </p>
      </Section>

      <Section
        tone="dark"
        kicker="The honest limit"
        title="Why some totals say “From 8 of 9 foods”"
        intro="Not every source measured every nutrient. RepUp adds only the values that exist and tells you when a total is missing foods, instead of guessing."
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="text-[#0a0a0a]">
            <DataTable
              head={['Nutrient', 'Day total', '% DV', 'Counted from']}
              highlight={2}
              rows={DAY_ROWS}
              minWidth={440}
              caption={<span className="text-white/60">One vegetarian day, summed from RepUp’s food list: values may not add up exactly because of rounding.</span>}
            />
          </div>
          <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
            <p>
              The day: 1 plate poha, 1 cup chai with sugar, 2 roti with 1 katori rajma and 1 katori dahi at lunch, 1 guava, then 2 roti with
              1 katori palak paneer and a glass of toned milk. Nine foods logged.
            </p>
            <p>
              Chai has no measured vitamins or minerals in RepUp’s list, so most totals come from 8 of 9 foods. Vitamin A is the striking one:
              the poha, roti, rajma and palak paneer entries have no vitamin A figure in their source, so the day reads 23% from just 3 foods.
              RepUp’s own raw spinach entry has 469 µg of vitamin A per 100 g, so the real number is higher.
            </p>
            <p className="text-white">That’s why RepUp prints “From 3 of 9 foods” under it, instead of showing 23% as if it were complete.</p>
          </div>
        </div>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">How to see your vitamins and minerals for a day</h2>
        <p className="mb-10 max-w-2xl text-lg text-[#525252]">No setup. If you’re already logging food, the numbers are there.</p>
        <Steps steps={STEPS} cols={2} />
      </section>

      <Section tone="white" title="What it’s good for, and what it isn’t">
        <Cards
          cols={2}
          items={[
            { tag: 'Good for', title: 'Spotting patterns', body: 'If fibre sits under 50% day after day, or sodium keeps crossing 100%, you’ll see it.' },
            { tag: 'Good for', title: 'Vegetarian iron and calcium', body: 'See how much your dal, rajma, palak, dahi and milk actually add up to on a normal day.' },
            { tag: 'Not for', title: 'Diagnosing anything', body: 'The Daily Value is a label number for a general adult, not your personal need. Blood tests and doctors do that job.' },
            { tag: 'Not for', title: 'Exact totals', body: 'Missing values, home-cooked estimates and quick adds all mean the real day can differ. Read it as a guide.' },
          ]}
        />
      </Section>

      <section className="mx-auto w-full max-w-3xl px-4 pt-20 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Also in Food mode</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-[#404040]">
          The nutrients sit on top of a full <A href="/calorie-counter-app">calorie counter app</A> for Indian food: about 1,000 built-in foods
          in roti and katori sizes, a <A href="/barcode-calorie-scanner">barcode scanner</A> for packets, and a{' '}
          <A href="/food-photo-calorie-counter">food photo check</A>. Tracking macros closely? See the <A href="/macro-tracker-app">macro tracker</A>.
        </p>
      </section>

      <FaqSection faqs={FAQS} title="Nutrition tracking: questions" />
      <CtaBand title="See what your food gives you, not just the calories." body="Free. No ads. Food, gym and running in one app." />
    </LandingShell>
  );
}
