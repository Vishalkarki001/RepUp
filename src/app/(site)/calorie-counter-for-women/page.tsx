import { A, Callout, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /calorie-counter-for-women: RepUp's food mode for women. Only claims from
 * FOOD_FACTS (src/lib/site.ts). Target numbers follow src/lib/food/core.ts
 * (bmr, maintenance, goalFor: Mifflin–St Jeor, −161 for women, light = ×1.375,
 * lose = max(maintenance − 500, 1,200, resting burn), protein 1.6 / 2 g per kg).
 * Iron and calcium per serving come from src/lib/food/curated-micro.json and
 * the % uses the app's Daily Values (iron 18 mg, calcium 1,300 mg).
 * No medical advice: PCOS, thyroid, pregnancy and breastfeeding go to a doctor.
 * Look: rose accent, worked example table first, protein split, nutrient
 * table, dark "what we won't tell you" band. No steps block on this page.
 * Main keywords: calorie counter for women India, calorie tracker for women
 * weight loss, women protein intake tracker, iron intake tracker women.
 */

const PATH = '/calorie-counter-for-women';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Calorie Counter for Women: Protein, Iron and Calcium | RepUp',
  description:
    'A calorie counter for women in India: a target from your own age, height, weight and sex, plus protein, iron and calcium from Indian food. Free, no ads.',
  keywords: [
    'calorie counter for women India',
    'calorie tracker for women weight loss',
    'women protein intake tracker',
    'iron intake tracker women',
    'calcium intake tracker',
    'calorie counter for female',
    'how many calories should a woman eat India',
    'protein intake for women Indian food',
    'iron rich Indian food per katori',
    'women calorie target calculator',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many calories should a woman eat a day?',
    a: 'It depends on age, height, weight and how active you are. For example, a 28-year-old woman who is 160 cm, 58 kg and lightly active burns about 1,760 kcal a day, so that keeps her weight the same. RepUp’s calculator works out your own number.',
  },
  {
    q: 'Why does a calorie counter ask if I’m a woman or a man?',
    a: 'The Mifflin–St Jeor formula has a different constant for each. At the same age, height and weight, it gives a woman a resting burn 166 kcal lower than a man’s, so the daily target is lower too.',
  },
  {
    q: 'How much protein should a woman eat a day?',
    a: 'RepUp sets 1.6 g of protein per kg of body weight, or 2 g per kg while losing fat to help keep muscle. For a 58 kg woman that is about 93 g, or 116 g while losing. You can also set your own split.',
  },
  {
    q: 'Can I track iron and calcium in RepUp?',
    a: 'Yes. Tap the calories card for the day’s iron, calcium and other nutrients, each with a % of the Daily Value. They count only foods whose source measured them, so a quick add or a packet without that data is left out.',
  },
  {
    q: 'What is the lowest calorie target RepUp will suggest for women?',
    a: 'For weight loss RepUp never suggests less than 1,200 kcal a day for women, and never less than your resting burn. The lose-fat plan aims for about half a kilo a week.',
  },
  {
    q: 'Is RepUp suitable for PCOS, thyroid or pregnancy?',
    a: 'RepUp is not built for medical diets and does not give advice for PCOS, thyroid problems, pregnancy or breastfeeding. You can log your food in it, but ask your doctor what target is right for you.',
  },
];

/** [food, serving, kcal, protein g, iron, calcium] from RepUp’s list, per serving. */
const NUTRIENTS: [string, string, number, string, string, string][] = [
  ['Palak paneer', '1 katori (150 g)', 225, '10.5', '5.3 mg (30%)', '327 mg (25%)'],
  ['Rajma (curry)', '1 katori (150 g)', 195, '9.0', '3.1 mg (17%)', '65 mg (5%)'],
  ['Masoor dal (cooked)', '1 katori (150 g)', 167, '10.5', '2.9 mg (16%)', '38 mg (3%)'],
  ['Chole / chana masala', '1 katori (150 g)', 225, '9.8', '2.5 mg (14%)', '42 mg (3%)'],
  ['Soya chunks (dry)', '1 handful (25 g)', 86, '13.0', '2.3 mg (13%)', '60 mg (5%)'],
  ['Tofu (firm)', '100 g', 144, '17.3', '1.6 mg (9%)', '201 mg (15%)'],
  ['Milk, toned', '1 glass (250 ml)', 145, '7.8', '0.05 mg (<1%)', '300 mg (23%)'],
  ['Curd / dahi', '1 katori (150 g)', 90, '4.7', '0.1 mg (<1%)', '182 mg (14%)'],
  ['Egg (boiled)', '1 egg (50 g)', 78, '6.3', '0.6 mg (3%)', '25 mg (2%)'],
];

export default function CalorieCounterForWomenPage() {
  return (
    <LandingShell
      path={PATH}
      accent="rose"
      jsonLd={[
        appLd('Free calorie counter for women: a daily target from your own age, height, weight and sex, with protein, iron and calcium from Indian food.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Calorie counter for women'),
      ]}
    >
      <Hero
        kicker="Your numbers · Indian food · free"
        title={
          <>
            A calorie target built from <Hl>your own numbers.</Hl>
          </>
        }
        intro="Not a fixed 1,200 for everyone. RepUp works out your calories from your age, height, weight, sex and activity, then tracks protein, iron and calcium in the dal, sabzi and dahi you already eat."
        cta="Work out my target"
        secondary={{ href: '#iron-calcium', label: 'Iron and calcium table' }}
        bullets={['Mifflin–St Jeor formula', 'Protein, iron, calcium', 'No ads']}
        mock={<PhoneMock screen="food" />}
      />

      <ShortAnswer label="What makes a calorie counter work for women?">
        It should start from your own body, not a generic number. RepUp uses your age, height, weight, sex and activity in the
        Mifflin–St Jeor formula, never suggests less than 1,200 kcal for weight loss, and tracks protein, iron and calcium from Indian
        food with a % of the Daily Value.
      </ShortAnswer>

      <Section
        kicker="One example, worked out"
        title="How many calories should a woman eat? Here’s the maths."
        intro="A 28-year-old, 160 cm, 58 kg, goes to the gym 1–3 days a week (RepUp calls this “light”). Same person, with only the sex changed, for comparison."
      >
        <DataTable
          head={['', 'Woman', 'Man, same stats']}
          highlight={1}
          rows={[
            ['Resting burn', '1,279 kcal', '1,445 kcal'],
            ['To stay the same weight', '1,760 kcal', '1,990 kcal'],
            ['RepUp’s lose-fat target', '1,280 kcal', '1,500 kcal'],
            ['Protein while losing (2 g/kg)', '116 g', '116 g'],
          ]}
          caption="Resting burn = 10 × 58 + 6.25 × 160 − 5 × 28, then −161 for a woman (1,279) or +5 for a man (1,445). Light activity × 1.375, rounded to 10."
        />
        <Prose className="mt-8">
          <p>
            Notice the lose-fat row. Maintenance minus 500 would be about 1,260 kcal for her. RepUp doesn’t go below her resting burn,
            so it sets 1,280. A smaller body has less room to cut, and the app respects that instead of pushing a crash diet.
          </p>
          <p>
            It’s a starting point. If your weight doesn’t move the way you want in 2–3 weeks, change the target. Try your own numbers
            in the <A href="/calorie-calculator">calorie calculator</A>.
          </p>
        </Prose>
      </Section>

      <Split
        kicker="Protein"
        title="A protein target set by your own body weight"
        mock={<PhoneMock screen="food" theme="light" />}
      >
        <Prose>
          <p>
            RepUp sets protein at <b>1.6 g per kg</b> of body weight, or <b>2 g per kg</b> while you’re losing fat, to help hold on to
            muscle. At 58 kg that’s about 93 g a day, or 116 g while cutting.
          </p>
          <p>
            That can feel like a lot on dal and roti alone. A handful of soya chunks gives 13 g, 100 g of tofu 17.3 g, a katori of palak
            paneer 10.5 g. The app shows protein left for the day, so you see the gap before dinner, not after.
          </p>
          <p>
            Want a different split? Type your own calories and protein / carbs / fat in %, and RepUp works out the grams. The{' '}
            <A href="/protein-calculator">protein calculator</A> shows the range for your weight.
          </p>
        </Prose>
      </Split>

      <Section
        id="iron-calcium"
        tone="white"
        kicker="Iron and calcium"
        title="Iron intake tracker: what common Indian foods give you"
        intro="Tap the calories card in RepUp and you see the day’s iron, calcium, folate and more. Here is what one serving adds."
      >
        <DataTable
          head={['Food', 'Serving', 'kcal', 'Protein (g)', 'Iron (% DV)', 'Calcium (% DV)']}
          rows={NUTRIENTS.map(([food, serving, kcal, protein, iron, calcium]) => [food, serving, String(kcal), protein, iron, calcium])}
          minWidth={680}
          caption="From RepUp’s food list (USDA and Indian Nutrient Databank values). % DV uses the same label values as the app: 18 mg iron and 1,300 mg calcium. Home dishes vary with the recipe."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Dahi and milk carry calcium but almost no iron. Rajma, dal and palak carry iron. A thali with both covers more ground than
          either on its own. For the full nutrient view, see the <A href="/nutrition-tracker-app">nutrition tracker</A>.
        </p>
      </Section>

      <Section tone="dark" kicker="Where RepUp stops" title="What a calorie app shouldn’t decide for you" width="narrow">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
          <p>
            PCOS, thyroid problems, pregnancy, breastfeeding, a low iron result in a blood test: these need a doctor, not an app. RepUp
            is not built for medical diets, doesn’t make meal plans and doesn’t give advice for any of them.
          </p>
          <p>
            The % Daily Value is a label reference, the same for everyone. It is not your personal need. If you think you’re low on
            iron or calcium, ask your doctor what you need and use RepUp to log what you eat.
          </p>
        </div>
      </Section>

      <section className="mx-auto w-full max-w-3xl px-4 pt-16 sm:px-6 md:pt-20">
        <Callout title="Training as well?">
          The gym side of RepUp logs sets, reps and kg, and shows what to beat next time. Start with{' '}
          <A href="/strength-training-for-women">strength training for women</A>. If weight loss is the goal, read{' '}
          <A href="/calorie-counter-for-weight-loss">calorie counting for weight loss</A> and the{' '}
          <A href="/blog/protein-per-100-calories-indian-foods">Indian foods with the most protein per 100 calories</A>.
        </Callout>
      </section>

      <FaqSection faqs={FAQS} title="Calorie counter for women: questions" />
      <CtaBand title="Your target, your food, your pace." body="Free calorie counter with protein, iron and calcium. No ads." cta="Start free" />
    </LandingShell>
  );
}
