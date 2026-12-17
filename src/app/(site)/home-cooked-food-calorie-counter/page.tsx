import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /home-cooked-food-calorie-counter: ghar ka khana in RepUp. Only claims from
 * FOOD_FACTS (src/lib/site.ts). Numbers come from RepUp's food list
 * (src/lib/food/foods.ts); the less / extra oil columns use the app's own rule
 * (src/lib/food/core.ts OIL_FAT_PER_100G: ±3 g fat per 100 g, so ±4.5 g fat =
 * ±40.5 kcal on a 150 g katori, rounded like the app does).
 * Look: orange accent, oil table first, dark "why ~" band, servings cards, steps.
 * Main keywords: home cooked food calorie counter, ghar ka khana calories,
 * homemade Indian food calorie tracker, sabzi calories per katori.
 */

const PATH = '/home-cooked-food-calorie-counter';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Home Cooked Food Calorie Counter: Ghar Ka Khana by Katori | RepUp',
  description:
    'Count calories in ghar ka khana: dal, sabzi, rajma and roti by the katori, with less, normal or extra oil. A free home food calorie counter for India, no ads.',
  keywords: [
    'home cooked food calorie counter',
    'ghar ka khana calories',
    'homemade Indian food calorie tracker',
    'sabzi calories per katori',
    'dal calories per katori',
    'calories in homemade dal',
    'katori calorie counter',
    'how many calories in one katori sabzi',
    'oil in sabzi calories',
    'tiffin calories India',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many calories are in one katori of dal?',
    a: 'In RepUp’s list, a 150 g katori of plain cooked dal is about 135 kcal and dal tadka is about 188 kcal. With less oil the dal tadka drops to about 147 kcal; with extra oil it goes up to about 228 kcal.',
  },
  {
    q: 'How many calories are in a katori of sabzi?',
    a: 'It depends on the vegetable and the oil. A 150 g katori is about 90 kcal for lauki, 152 kcal for aloo gobi and 165 kcal for bhindi masala with normal oil. Most of the difference between homes is the oil.',
  },
  {
    q: 'How accurate are calories for home-cooked food?',
    a: 'They are estimates. Home dishes in RepUp are typical recipes and are marked with “~”, because your oil, ghee and katori size can be different. Raw foods, milk and packets are closer to lab or label values.',
  },
  {
    q: 'What does less, normal or extra oil change?',
    a: 'For dishes cooked in oil, RepUp takes away or adds 3 g of fat per 100 g. On a 150 g katori that is 4.5 g of fat, about 40 kcal, close to one teaspoon of oil (44 kcal).',
  },
  {
    q: 'What size is a katori in RepUp?',
    a: 'A katori of dal, sabzi or curry is 150 g, a katori of rice is 150 g and a medium roti is 40 g. If your bowl is bigger, tap grams and type the weight instead.',
  },
  {
    q: 'Can I search ghar ka khana in Hindi?',
    a: 'Yes. Search works with Hindi and Hinglish names like dahi, chawal, ghiya or lauki, and it forgives small spelling mistakes.',
  },
];

const STEPS = [
  { title: 'Search the dish', body: 'In Add food, type it the way you say it at home: dal, rajma, lauki, aloo gobi. Hindi and Hinglish names work.' },
  { title: 'Pick katori, roti or piece', body: 'One katori is 150 g. Two rotis is two rotis. A bigger bowl? Tap grams and type the weight.' },
  { title: 'Set the oil', body: 'Less, normal or extra. If the tadka was heavy today, pick extra. Calories and fat change as you tap.' },
  { title: 'Add it to the meal', body: 'Lunch, dinner or a tiffin snack. Eating the same thing tomorrow? “Same meal as yesterday” is one tap.' },
];

/** [dish, slug, less oil, normal, extra oil, protein] for one 150 g katori. */
const KATORI: [string, string, number, number, number, number][] = [
  ['Dal tadka / dal fry', 'dal-tadka-dal-fry', 147, 188, 228, 9.0],
  ['Rajma (curry)', 'rajma-curry', 155, 195, 236, 9.0],
  ['Chole / chana masala', 'chole-chana-masala', 185, 225, 266, 9.8],
  ['Palak paneer', 'palak-paneer', 185, 225, 266, 10.5],
  ['Aloo gobi', 'aloo-gobi', 111, 152, 192, 3.5],
  ['Bhindi masala', 'bhindi-masala', 125, 165, 206, 3.3],
  ['Mixed veg sabzi', 'mixed-veg-sabzi', 96, 137, 177, 3.8],
  ['Lauki sabzi', 'lauki-sabzi', 50, 90, 131, 1.5],
];

export default function HomeCookedFoodCalorieCounterPage() {
  return (
    <LandingShell
      path={PATH}
      accent="orange"
      jsonLd={[
        appLd('Free calorie counter for home-cooked Indian food: dal, sabzi, rajma and roti by the katori, with less, normal or extra oil.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Home cooked food calorie counter'),
        howToLd('How to log a home-cooked Indian meal in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Ghar ka khana · katori · oil level"
        title={
          <>
            Calories for ghar ka khana, <Hl>katori by katori.</Hl>
          </>
        }
        intro="Dal, sabzi, two rotis, a katori of dahi. RepUp counts home food the way you serve it, by the katori and the roti, and lets you say how much oil went in."
        cta="Count my thali free"
        secondary={{ href: '#katori', label: 'See the katori table' }}
        bullets={['Katori, roti and piece sizes', 'Less, normal or extra oil', 'Free, no ads']}
        mock={<PhoneMock screen="food" />}
      />

      <ShortAnswer label="How do you count calories in home-cooked food?">
        Log it in servings, not guesses. Pick the dish, the number of katoris or rotis, and how oily it was. RepUp uses a typical home
        recipe for each dish, marks it “~” because every kitchen is different, and changes the fat and calories when you choose less,
        normal or extra oil.
      </ShortAnswer>

      <Section
        id="katori"
        tone="white"
        kicker="One katori, three kitchens"
        title="Sabzi and dal calories per katori, by oil level"
        intro="Same dish, same 150 g katori. The only thing that changes is the oil. This is the setting you pick in the app."
      >
        <DataTable
          head={['Dish (1 katori, 150 g)', 'Less oil', 'Normal', 'Extra oil', 'Protein']}
          highlight={2}
          rows={KATORI.map(([name, slug, less, normal, extra, protein]) => [
            <A key={slug} href={`/calories/${slug}`}>
              {name}
            </A>,
            `~${less} kcal`,
            `~${normal} kcal`,
            `~${extra} kcal`,
            `${protein.toFixed(1)} g`,
          ])}
          caption="From RepUp’s food list (IFCT / USDA values, typical home recipes). Less or extra oil takes away or adds 4.5 g of fat per katori, about 40 kcal."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Look at lauki: 50 kcal with a light hand, 131 kcal with a heavy one. The vegetable didn’t change. The full story of the
          tadka is in <A href="/blog/oil-ghee-hidden-calories">how much oil and ghee really add to Indian home food</A>.
        </p>
      </Section>

      <Section tone="dark" kicker="The ~ sign" title="Why home food is always an estimate" width="narrow">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
          <p>
            A packet has a label. The rajma made at home doesn’t. One home uses mustard oil, another uses ghee. Some katoris hold 120 g,
            some hold 200 g. So RepUp shows home dishes as a typical recipe and puts a “~” next to the number.
          </p>
          <p>
            The two things that move the number most are easy to fix. Oil: pick less, normal or extra. Amount: pick katori or type
            grams. One teaspoon of cooking oil is 44 kcal and one teaspoon of ghee is 45 kcal in RepUp’s list, so a spoon of ghee on
            the dal is worth logging.
          </p>
          <p className="text-white/60">
            What RepUp won’t do: it doesn’t make meal plans, and it isn’t built for medical diets. If a doctor gave you a diet, follow
            that.
          </p>
        </div>
      </Section>

      <Section
        kicker="Real portions"
        title="Katori, roti or piece: log it the way you serve it"
        intro="Nobody weighs dal at the dinner table. So the servings are the ones you already use."
      >
        <Cards
          cols={4}
          items={[
            { tag: 'Roti', title: '1 roti = 106 kcal', body: 'A plain 40 g roti. Small (30 g) is 79 kcal, big (55 g) is 145 kcal. Roti with ghee is 142 kcal.' },
            { tag: 'Katori', title: '1 katori = 150 g', body: 'For dal, sabzi and curry. White rice is 195 kcal a katori, curd is 90 kcal.' },
            { tag: 'Piece', title: 'Paratha, egg, chilla', body: 'An aloo paratha (130 g) is 312 kcal. A moong dal chilla (60 g) is 108 kcal.' },
            { tag: 'Grams', title: 'Bigger bowl? Type it', body: 'Tap grams and type 220. Calories, protein, carbs and fat change as you type.' },
          ]}
        />
      </Section>

      <Section
        tone="white"
        kicker="A normal weekday lunch"
        title="One home thali, three ways"
        intro="2 rotis, 1 katori dal tadka, 1 katori aloo gobi, 1 katori dahi. Only the oil in the dal and the sabzi changes."
        width="narrow"
      >
        <DataTable
          minWidth={420}
          head={['Oil in dal and sabzi', 'Plate total']}
          highlight={1}
          rows={[
            ['Less', '~560 kcal'],
            ['Normal', '~642 kcal'],
            ['Extra', '~722 kcal'],
          ]}
          caption="Normal: 212 (2 rotis) + 188 (dal tadka) + 152 (aloo gobi) + 90 (dahi) = 642 kcal. Less: 212 + 147 + 111 + 90 = 560. Extra: 212 + 228 + 192 + 90 = 722."
        />
        <Prose className="mt-8">
          <p>
            That’s a 162 kcal swing on the same plate. Eat it every day and it adds up. You don’t need to measure every drop: just be
            honest about whether today’s tadka was light or heavy.
          </p>
        </Prose>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">How to log a home-cooked meal in RepUp</h2>
        <Steps steps={STEPS} cols={4} />
        <div className="mt-8 max-w-3xl">
          <Callout title="Plate in front of you, no time to search?">
            Take a photo with the <A href="/food-photo-calorie-counter">food photo calorie counter</A> and check the grams it guesses.
            No scale at home? Read <A href="/track-calories-without-weighing">how to track calories without weighing</A>, or the longer
            guide on <A href="/how-to-count-calories-indian-food">how to count calories in Indian food</A>. Every dish is also in the{' '}
            <A href="/calories">Indian food calorie chart</A>.
          </Callout>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Home food calories: questions" />
      <CtaBand title="Log tonight’s dinner in a minute." body="Dal, sabzi, roti and your oil level. Free, no ads." cta="Start free" />
    </LandingShell>
  );
}
