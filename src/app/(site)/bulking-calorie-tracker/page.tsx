import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /bulking-calorie-tracker: RepUp's build-muscle calorie target plus the workout log.
 * Claims only from FOOD_FACTS / APP_FACTS (src/lib/site.ts) and goalFor() in
 * src/lib/food/core.ts (maintenance + 300 kcal, protein 1.6 g per kg, fat 25%).
 * Food numbers from RepUp's own food list.
 * Main keywords: bulking calorie tracker, calorie tracker for muscle gain, bulking app,
 * calorie surplus tracker, weight gain calorie counter.
 */

const PATH = '/bulking-calorie-tracker';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Bulking Calorie Tracker: Lean Bulk on Indian Food | RepUp',
  description:
    'A free bulking calorie tracker for Indian food: a +300 kcal build-muscle target, protein in grams, and your gym sets and kg in the same app. No ads, any phone.',
  keywords: [
    'bulking calorie tracker',
    'calorie tracker for muscle gain',
    'bulking app',
    'calorie surplus tracker',
    'weight gain calorie counter',
    'lean bulk calorie tracker',
    'how many calories to bulk',
    'bulking app India free',
    'high calorie Indian foods for bulking',
    'food and workout tracker for muscle gain',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many calories do I need to bulk?',
    a: 'RepUp’s build-muscle target is your maintenance calories plus 300 kcal a day, a lean bulk of roughly ¼ kg a week. Maintenance comes from the Mifflin–St Jeor formula using your age, height, weight, sex and activity.',
  },
  {
    q: 'How much protein should I eat while bulking?',
    a: 'The build-muscle target sets protein at 1.6 g per kg of body weight, so a 58 kg lifter gets about 93 g a day. You can change it by typing your own calories and protein / carbs / fat split.',
  },
  {
    q: 'Can I track my workouts and my food in the same app?',
    a: 'Yes. RepUp has Workout, Running and Food modes on one account; switch from the account menu. Your sets, reps and kg sit next to your calories and body weight.',
  },
  {
    q: 'I eat a lot but don’t gain weight. Why?',
    a: 'Usually the food is less than it feels. Log a few normal days honestly and compare with your target; if kcal left is still big at night, add an easy extra like a glass of full-cream milk (215 kcal).',
  },
  {
    q: 'How fast should the scale go up on a bulk?',
    a: 'A +300 kcal surplus aims at roughly ¼ kg a week. Weigh in once a week and watch the trend for 3 to 4 weeks before changing anything.',
  },
  {
    q: 'Is RepUp free?',
    a: 'Yes. Food, workout and running modes are free with no ads and no paid tier. It works on Android, iPhone and laptop from the browser.',
  },
];

const STEPS = [
  { title: 'Pick Build muscle', body: 'In Food mode, open Know your calories, enter age, height, weight, sex and activity, and choose Build muscle.' },
  { title: 'Eat to the number', body: 'Log meals by search, barcode or a food photo. When kcal left is still high at 9 pm, that’s your cue for a glass of milk.' },
  { title: 'Log lifts and weigh in', body: 'Switch to Workout mode for your sets and kg. Weigh in weekly and check the body weight chart and your lift charts together.' },
];

const ADD_ONS: [string, string, string, string][] = [
  ['Peanut butter', '1 tbsp (16 g)', '94 kcal', '4.0 g'],
  ['Peanuts', '1 handful (30 g)', '170 kcal', '7.7 g'],
  ['Milk, full cream', '1 glass (250 ml)', '215 kcal', '8.0 g'],
  ['Paneer', '100 g', '265 kcal', '18.3 g'],
  ['Banana', '1 medium (100 g)', '89 kcal', '1.1 g'],
  ['Ghee', '1 tsp (5 g)', '45 kcal', '0 g'],
  ['Egg, boiled', '1 egg (50 g)', '78 kcal', '6.3 g'],
  ['Curd / dahi', '1 katori (150 g)', '90 kcal', '4.7 g'],
];

export default function BulkingCalorieTrackerPage() {
  return (
    <LandingShell
      path={PATH}
      accent="orange"
      jsonLd={[
        appLd('Free bulking calorie tracker: a build-muscle calorie target (maintenance + 300 kcal), protein in grams, Indian food, and a gym workout log in the same app.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Bulking calorie tracker'),
        howToLd('How to track a lean bulk in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Build muscle · calories + lifts"
        title={
          <>
            Bulking calorie tracker for people who <Hl>also log their lifts.</Hl>
          </>
        }
        intro="Eat about 300 kcal over maintenance, hit your protein, and see whether your bench and squat go up with the scale. Food and gym, one free app."
        cta="Start your bulk free"
        secondary={{ href: '#numbers', label: 'See the numbers' }}
        bullets={['+300 kcal target', 'Protein in grams', 'Sets and kg logged']}
        mock={<PhoneMock screen="progress" />}
      />

      <ShortAnswer label="What does a bulking calorie tracker do?">
        It tells you whether you really ate enough to grow. RepUp sets a build-muscle target of maintenance plus 300 kcal and protein at
        1.6 g per kg, then counts your meals against it. Because your workouts are logged in the same app, you can check that the extra
        food is showing up as heavier lifts.
      </ShortAnswer>

      <Split kicker="One app" title="Your food and your lifts, side by side." mock={<PhoneMock screen="log" theme="light" />}>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[
            ['Last time, next to every set', 'Each exercise shows what you lifted last time and suggests today’s target: one more rep, or a bit more weight.'],
            ['Charts per exercise', 'See your bench, squat or deadlift climb week by week, plus weekly sets per muscle.'],
            ['Body weight log', 'Weigh in weekly. If the scale climbs but lifts don’t, look at sleep and training, not just food.'],
            ['Same account', 'Phone at the gym, laptop at home. Workouts log even without signal and save when you’re back online.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[#525252]">
          The training side, with sets and progressive overload: <A href="/muscle-gain-workout-log">muscle gain workout log</A>.
        </p>
      </Split>

      <Section
        id="numbers"
        tone="dark"
        kicker="Worked example"
        title="How much should I eat to bulk? One lifter’s numbers"
        intro="A 22-year-old man, 170 cm, 58 kg, in the gym 3 to 5 days a week (Moderate). This is the exact sum RepUp runs when he picks Build muscle."
      >
        <Cards
          cols={4}
          items={[
            { tag: 'Resting burn', title: '1,537.5 kcal', body: '10 × 58 + 6.25 × 170 − 5 × 22 + 5 (Mifflin–St Jeor).' },
            { tag: 'Maintenance', title: '2,383 kcal', body: '1,537.5 × 1.55 for Moderate activity. Eat this and weight stays put.' },
            { tag: 'Build muscle', title: '2,680 kcal', body: '2,383 + 300, rounded to the nearest 10. A lean bulk.' },
            { tag: 'Protein', title: '93 g', body: '1.6 g × 58 kg. Fat is 25% of calories (74 g); carbs fill the rest (about 411 g).' },
          ]}
        />
      </Section>

      <Section
        kicker="Easy extra calories"
        title="High-calorie Indian foods that make a surplus easier"
        intro="Eating 2,600+ kcal every day is hard when you’re not hungry. These add a lot without cooking another meal."
      >
        <DataTable
          head={['Food', 'Serving', 'Calories', 'Protein']}
          highlight={2}
          rows={ADD_ONS}
          caption="From RepUp’s food list (IFCT / USDA values)."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Callout title="The 300 kcal glass">
            1 glass full-cream milk (215) + 1 banana (89) = 304 kcal. That one glass is the whole daily surplus. Add 1 tbsp peanut butter
            (94) and it’s 398 kcal with 13.1 g protein.
          </Callout>
          <Callout title="Ghee on roti">
            A roti with ghee is 142 kcal against 106 for a plain one: 36 kcal more each. Four rotis a day is 144 kcal extra with no extra
            chewing.
          </Callout>
        </div>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">Track a lean bulk in RepUp</h2>
        <Steps steps={STEPS} />
      </section>

      <Section
        tone="white"
        width="narrow"
        title="Before you start a bulk"
        intro={
          <>
            For a full day of Indian meals at around 2,800 kcal, see the <A href="/weight-gain-diet-indian">weight gain diet (Indian)</A>{' '}
            guide. To track protein on its own, there’s the <A href="/protein-tracker-app">protein tracker</A>. And for the foods that give the
            most protein per calorie, read <A href="/blog/protein-per-100-calories-indian-foods">protein per 100 calories</A>.
          </>
        }
      >
        <Callout tone="note" title="The honest part">
          The +300 kcal target comes from a formula, so your real number may be higher or lower. If your weekly weight is flat for three or
          four weeks, type in a higher target yourself. RepUp doesn’t make meal plans and isn’t for medical diets. This page is general
          information, not medical advice.
        </Callout>
      </Section>

      <FaqSection faqs={FAQS} title="Bulking and calories: questions" />
      <CtaBand title="Eat the surplus. Watch the lifts go up." body="Free. No ads. Food, gym and running in one app." cta="Start your bulk free" />
    </LandingShell>
  );
}
