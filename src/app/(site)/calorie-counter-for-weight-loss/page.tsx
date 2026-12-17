import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /calorie-counter-for-weight-loss: RepUp's food mode for people trying to lose fat.
 * Claims only from FOOD_FACTS / APP_FACTS (src/lib/site.ts) and goalFor() in
 * src/lib/food/core.ts (maintenance − 500 kcal, never below the resting burn or
 * 1,200 / 1,500 kcal; protein 2 g per kg). Food numbers from RepUp's own food list.
 * Main keywords: calorie counter for weight loss, calorie deficit tracker,
 * weight loss calorie app India, fat loss food tracker.
 */

const PATH = '/calorie-counter-for-weight-loss';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Calorie Counter for Weight Loss: Indian Food, Free | RepUp',
  description:
    'A free calorie counter for weight loss: set a fat-loss target of about ½ kg a week, log roti, dal and chai in Indian servings and see kcal left each day.',
  keywords: [
    'calorie counter for weight loss',
    'calorie deficit tracker',
    'weight loss calorie app India',
    'fat loss food tracker',
    'calorie tracker to lose weight',
    'calorie deficit app free',
    'half kg a week calorie deficit',
    'low calorie Indian food swaps',
    'weight loss food diary India',
    'calorie counter for fat loss Indian food',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many calories should I eat to lose weight?',
    a: 'RepUp works out your maintenance calories with the Mifflin–St Jeor formula (age, height, weight, sex, activity) and takes 500 kcal off, which is about ½ kg a week. It never sets the target below your resting burn, or below 1,200 kcal for women and 1,500 kcal for men.',
  },
  {
    q: 'What is a calorie deficit?',
    a: 'Eating fewer calories than your body burns in a day. A deficit of about 500 kcal a day adds up to roughly ½ kg of body fat a week, which is the pace RepUp’s lose-fat target is built on.',
  },
  {
    q: 'Can I count calories in roti, dal and sabzi?',
    a: 'Yes. About 1,000 foods are built in, with Indian servings like 1 roti, 1 katori and 1 piece. Home-cooked dishes are marked ~ because the recipe changes the number, and you can set the oil to less, normal or extra.',
  },
  {
    q: 'My weight went up one morning. Is the deficit not working?',
    a: 'One weigh-in tells you very little: water, salt and a late dinner all move the scale. Weigh once a week at the same time and look at the trend over 3 to 4 weeks on the body weight chart.',
  },
  {
    q: 'Is RepUp free?',
    a: 'Yes. Food mode, workouts and running are all free, with no ads and no paid tier. It runs in the browser and installs on Android and iPhone home screens.',
  },
  {
    q: 'Does RepUp give me a weight loss diet plan?',
    a: 'No. RepUp counts what you eat against a target; it doesn’t make meal plans and isn’t meant for medical diets. For sample days, read the Indian diet plan guide on this site, and if you have a health condition, follow your doctor.',
  },
];

const STEPS = [
  { title: 'Switch to Food mode', body: 'Open the account menu and pick Food mode. Your workouts and runs stay where they are.' },
  { title: 'Choose Lose fat', body: 'In Know your calories, enter age, height, weight, sex and activity, then pick Lose fat. You get a daily kcal target and protein in grams.' },
  { title: 'Log what you eat', body: 'Search the food, scan a packet’s barcode or take a photo of the plate. The top of the diary shows kcal left for today.' },
  { title: 'Weigh in once a week', body: 'Turn on the weekly weigh-in reminder and add your weight. The body weight chart shows the trend, not the daily noise.' },
];

const SWAPS: [string, string, string][] = [
  ['1 paratha, plain (80 g): 260 kcal', '1 roti (40 g): 106 kcal', '154'],
  ['1 butter naan (100 g): 320 kcal', '1 tandoori roti (60 g): 156 kcal', '164'],
  ['1 glass full-cream milk (250 ml): 215 kcal', '1 glass toned milk: 145 kcal', '70'],
  ['3 cups chai with sugar: 3 × 75 = 225 kcal', '3 cups chai, no sugar: 3 × 45 = 135 kcal', '90'],
  ['1 katori dal makhani (150 g): 240 kcal', '1 katori plain dal: 135 kcal', '105'],
  ['1 katori paneer butter masala: 345 kcal', '1 katori palak paneer: 225 kcal', '120'],
  ['1 masala dosa (200 g): 370 kcal', '2 idli + 1 katori sambar: 116 + 105 = 221 kcal', '149'],
  ['1 samosa (80 g): 248 kcal', '1 katori boiled moong sprouts: 103 kcal', '145'],
];

export default function CalorieCounterForWeightLossPage() {
  return (
    <LandingShell
      path={PATH}
      accent="green"
      jsonLd={[
        appLd('Free calorie counter for weight loss with Indian food: a lose-fat target of about ½ kg a week, kcal left each day, protein, and a body weight chart.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Calorie counter for weight loss'),
        howToLd('How to set up a calorie deficit in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        variant="light"
        kicker="Lose fat · Indian food · free"
        title={
          <>
            A calorie counter for weight loss that <Hl variant="light">knows what a katori is.</Hl>
          </>
        }
        intro="Set a target that loses about ½ kg a week, log roti, dal and chai in the servings you actually eat, and see how many calories are left before dinner."
        secondary={{ href: '#target', label: 'How the target is set' }}
        bullets={['Free, no ads', 'Kcal left, live', 'Weekly weigh-in']}
        mock={<PhoneMock screen="bodyweight" />}
      />

      <ShortAnswer label="How does a calorie counter help you lose weight?">
        It shows the one number that decides fat loss: calories eaten against calories burned. RepUp works out your daily burn, sets a
        target about 500 kcal lower (roughly ½ kg a week), and counts every roti and cup of chai against it. Stay under the target
        most days and the weekly weight trend goes down.
      </ShortAnswer>

      <Section
        id="target"
        tone="white"
        kicker="The maths, shown"
        title="How RepUp sets your weight loss calorie target"
        intro="No mystery number. Here is the exact sum for one example person: a 30-year-old woman, 160 cm, 70 kg, who walks and goes to the gym 1 to 3 days a week (Light)."
      >
        <DataTable
          head={['Step', 'Sum', 'Result']}
          highlight={2}
          rows={[
            ['Resting burn (Mifflin–St Jeor)', '10 × 70 + 6.25 × 160 − 5 × 30 − 161', '1,389 kcal'],
            ['Maintenance (Light activity)', '1,389 × 1.375', '1,910 kcal'],
            ['Lose fat target', '1,910 − 500, rounded to 10', '1,410 kcal'],
            ['Protein', '2 g × 70 kg', '140 g'],
            ['Fat', '25% of 1,410 kcal ÷ 9', '39 g'],
            ['Carbs', 'What’s left ÷ 4', '125 g'],
          ]}
          caption="RepUp never sets a lose-fat target below your resting burn, or below 1,200 kcal (women) or 1,500 kcal (men). Prefer your own numbers? Type in a kcal target and a protein / carbs / fat split."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Want to try the sum with your own numbers first? Use the <A href="/calorie-calculator">calorie calculator</A>: it runs the same
          formula.
        </p>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">Set up a calorie deficit in four steps</h2>
        <p className="mb-10 max-w-2xl text-lg text-[#525252]">About two minutes, once. After that it’s just logging meals.</p>
        <Steps steps={STEPS} cols={4} />
      </section>

      <Section
        kicker="Same plate, fewer calories"
        title="Indian food swaps that save 70 kcal or more each"
        intro="You don’t have to give up roti or chai. Two or three swaps like these in a day can make up most of a 500 kcal deficit."
      >
        <DataTable
          head={['Instead of', 'Try', 'kcal saved']}
          highlight={2}
          rows={SWAPS}
          minWidth={620}
          caption="Numbers from RepUp’s food list (IFCT / USDA values). Home-cooked food varies with the recipe, so treat them as close estimates."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Why the roti swap works so well, and what rice does instead: <A href="/blog/roti-vs-rice-calories">roti vs rice calories</A>. The
          biggest hidden number in home food is the tadka: <A href="/blog/oil-ghee-hidden-calories">how much oil and ghee really add</A>.
        </p>
      </Section>

      <Split reverse kicker="Progress" title="Watch the weekly trend, not the morning scale." mock={<PhoneMock screen="bodyweight" theme="light" />}>
        <Prose>
          <p>
            Body weight can move half a kilo or more from one day to the next. Salt, water and a late dinner do that, not fat. So RepUp
            asks for one weigh-in a week, with an optional reminder, and draws the line.
          </p>
          <p>Next to it, the Progress tab shows what you ate:</p>
          <ul>
            <li>calories by day, and your average kcal, protein, carbs and fat</li>
            <li>how many days you stayed on target</li>
            <li>your days-in-a-row logging streak</li>
          </ul>
          <p>If the weekly line is flat for three or four weeks, the food log usually tells you why.</p>
        </Prose>
      </Split>

      <Section tone="dark" title="Small things that keep a deficit going" intro="A deficit only works if you log most days, so logging has to be quick.">
        <Cards
          items={[
            { tag: 'Today', title: 'Kcal left, at the top', body: 'Breakfast, lunch, dinner and snacks add up live. You know at 6 pm if there’s room for a second roti.' },
            { tag: 'Speed', title: 'Same meal as yesterday', body: 'Same poha every morning? Copy yesterday’s meal in one tap.' },
            { tag: 'Speed', title: 'Quick add calories', body: 'At a wedding or a dhaba with no idea of the dish? Add a rough kcal number and move on.' },
            { tag: 'Honest', title: 'Oil: less, normal, extra', body: 'Home-cooked sabzi and dal let you pick the oil, because one teaspoon is 44 kcal.' },
            { tag: 'Habit', title: 'Lunch and dinner reminders', body: 'An optional nudge to log meals, skipped if you already did.' },
            { tag: 'Fix it', title: 'Edit with Undo', body: 'Logged the wrong katori size? Tap the food to change grams or remove it.' },
          ]}
        />
      </Section>

      <section className="mx-auto w-full max-w-3xl px-4 pb-4 sm:px-6">
        <Callout tone="note" title="What a calorie counter can’t do">
          The target is a starting point from a formula, not a medical prescription. Home-cooked food and photo results are estimates. RepUp
          has no meal plans and isn’t built for medical diets: if you have diabetes, a thyroid condition or anything similar, follow your
          doctor’s numbers. Everything on this page is general information.
        </Callout>
      </section>

      <Section
        tone="white"
        width="narrow"
        title="Want sample meals instead of a counter?"
        intro={
          <>
            The <A href="/indian-diet-plan-for-weight-loss">Indian diet plan for weight loss</A> has three sample days around 1,500 kcal, with
            kcal and protein for every meal. Pair it with RepUp: eat from the plan, log it here, and adjust when your weekly weight stalls.
            Lifting too? The <A href="/weight-loss-workout-tracker">weight loss workout tracker</A> page covers the gym side.
          </>
        }
      />

      <FaqSection faqs={FAQS} title="Calorie counting for weight loss: questions" />
      <CtaBand title="Set your fat-loss target in two minutes." body="Free. No ads. Food, gym and running in one app." />
    </LandingShell>
  );
}
