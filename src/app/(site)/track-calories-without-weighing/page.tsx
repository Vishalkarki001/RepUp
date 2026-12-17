import Link from 'next/link';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /track-calories-without-weighing: counting calories with household servings.
 * Claims only from FOOD_FACTS (src/lib/site.ts). Every serving size and number is
 * RepUp's food list (src/lib/food/foods.ts); servings can be logged in steps of ½.
 * Main keywords: count calories without a food scale, how to measure food without a
 * scale, calories in 1 katori, estimate portion sizes Indian food.
 * (Not "katori size in grams": that is /how-to-count-calories-indian-food.)
 */

const PATH = '/track-calories-without-weighing';

/** Link style for the dark band (the kit's <A> is made for light backgrounds). */
const darkLink = 'font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Count Calories Without a Food Scale: Indian Portions | RepUp',
  description:
    'Count calories without a food scale: RepUp logs Indian food by katori, roti, glass, piece and handful, each with fixed grams. Plus a milk-packet katori check.',
  keywords: [
    'count calories without a food scale',
    'how to measure food without a scale',
    'calories in 1 katori',
    'estimate portion sizes Indian food',
    'track calories without weighing food',
    'portion size guide Indian food',
    'count calories without measuring food',
    'handful of nuts in grams',
    'hand portion guide calories',
    'no kitchen scale calorie counting',
    'calorie counting with household measures',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How do I count calories without a food scale?',
    a: 'Use servings with known grams: katori, roti, glass, piece and handful. RepUp has these built in for Indian food, so you tap “1 katori dal” instead of weighing. For a mixed plate you can’t break down, take a photo and check the grams it suggests.',
  },
  {
    q: 'How many calories are in 1 katori of dal?',
    a: 'In RepUp’s food list a 150 g katori of plain cooked dal is about 135 kcal, dal tadka about 188 kcal and dal makhani about 240 kcal. Most of the gap is the oil, ghee and butter.',
  },
  {
    q: 'How many grams is a handful of nuts?',
    a: 'About 28 to 30 g. In RepUp a handful of peanuts is 30 g (170 kcal), and a handful of almonds or cashews is 28 g (162 and 155 kcal).',
  },
  {
    q: 'How many ml is a glass of milk?',
    a: 'RepUp uses 250 ml for a glass and 150 ml for a cup of chai. A glass of toned milk is about 145 kcal and a glass of full cream milk about 215 kcal.',
  },
  {
    q: 'Is counting without weighing accurate enough?',
    a: 'It is less exact than a scale, but if you log the same way every day the error stays steady. Your weekly average and weight trend then still show whether to eat more or less. It is not meant for medical diets.',
  },
  {
    q: 'Should I log rice raw or cooked?',
    a: 'Log what is on your plate: cooked rice by the katori (150 g, about 195 kcal). Raw rice is 360 kcal per 100 g and cooked rice 130, so mixing them up is the most common mistake.',
  },
];

const STEPS = [
  {
    title: 'Open a 500 ml milk packet',
    body: 'Or a 1 litre water bottle. Water and milk weigh about 1 g per ml, so the packet is your scale.',
  },
  {
    title: 'Fill your katori and count',
    body: 'Fill it to the level you usually serve. If 500 ml fills it 3 times, it holds about 167 ml. 5 times: about 100 ml.',
  },
  {
    title: 'Log your real size',
    body: 'Dal, kadhi and thin curries weigh close to water, so ml ≈ grams. Type the grams once, or log 1½ katori if yours is big.',
  },
];

/** [measure, grams in RepUp, example food (with /calories link slug), kcal]. */
const SERVINGS: [string, string, string, string, number][] = [
  ['Katori: dal, sabzi, curry', '150 g', 'Dal tadka', 'dal-tadka-dal-fry', 188],
  ['Katori: cooked rice', '150 g', 'White rice', 'rice-white-cooked', 195],
  ['Katori: dry dishes', '100 g', 'Paneer bhurji', 'paneer-bhurji', 230],
  ['Katori: khichdi', '200 g', 'Khichdi', 'khichdi', 250],
  ['Roti, medium', '40 g (small 30, big 55)', 'Plain roti', 'roti-chapati-plain', 106],
  ['Paratha, stuffed', '130 g', 'Aloo paratha', 'aloo-paratha', 312],
  ['Plate: poha', '180 g', 'Poha', 'poha', 306],
  ['Plate: biryani', '300 g', 'Chicken biryani', 'chicken-biryani', 570],
  ['Glass', '250 ml', 'Toned milk', 'milk-toned', 145],
  ['Cup', '150 ml', 'Chai with sugar', 'chai-milk-sugar', 75],
  ['Piece', '40 g', 'Idli', 'idli', 58],
  ['Piece', '50 g', 'Boiled egg', 'egg-boiled', 78],
  ['Handful', '30 g', 'Peanuts', 'peanuts', 170],
  ['Teaspoon', '5 g', 'Ghee', 'ghee', 45],
];

export default function TrackCaloriesWithoutWeighingPage() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free calorie counter that logs Indian food in household servings (katori, roti, glass, piece, handful) with fixed grams, so you can count calories without a food scale.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Count calories without weighing'),
        howToLd('How to find out how much your katori holds without a scale', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        variant="light"
        kicker="No food scale needed"
        title={
          <>
            Count calories without a food scale. <Hl variant="light">Use your katori.</Hl>
          </>
        }
        intro="RepUp logs food in the measures every Indian kitchen already has: katori, roti, glass, piece and handful. Each one has fixed grams behind it, so you tap a serving instead of weighing."
        cta="Start free"
        secondary={{ href: '#servings', label: 'See the servings' }}
        bullets={['Katori, roti, glass, piece', 'About 1,000 foods built in', 'Photo check as backup']}
        mock={<PhoneMock screen="food" theme="light" />}
      />

      <ShortAnswer label="Can you count calories without a food scale?">
        Yes. Log food in household servings with known grams. In RepUp a katori of dal or sabzi is 150 g, a medium roti 40 g, a glass 250 ml
        and a handful of peanuts 30 g. Check your own katori once with a 500 ml milk packet, and take a photo of plates you can’t break down.
      </ShortAnswer>

      <Section
        id="servings"
        kicker="The servings"
        title="How much is 1 katori, 1 roti, 1 glass? RepUp’s sizes"
        intro="These are the grams behind each serving in the app. Pick the serving, and the calories, protein, carbs and fat follow."
      >
        <DataTable
          head={['Measure', 'Grams in RepUp', 'Example', 'Calories']}
          highlight={3}
          rows={SERVINGS.map(([measure, grams, food, slug, kcal]) => [
            measure,
            grams,
            <A key={slug + measure} href={`/calories/${slug}`}>
              {food}
            </A>,
            `${kcal} kcal`,
          ])}
          caption="RepUp’s food list (IFCT / USDA values). Home-cooked dishes are typical recipes and marked ~ in the app."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Some foods change shape a lot. A roti can be small, medium or big, so the{' '}
          <A href="/calories/roti-chapati-plain">roti calories page</A> lists all three. Servings can be logged in halves too: ½ roti, 1½
          katori.
        </p>
      </Section>

      <Section tone="white" kicker="Your katori, not ours" title="How to measure food without a scale: the milk-packet check">
        <Steps steps={STEPS} />
        <div className="mt-8 max-w-2xl">
          <Callout title="Works best for anything runny">
            Dal, sambar, kadhi, milk and curd sit close to water, so the ml you count is close to the grams. Rice and dry sabzi are lighter
            for their size, so for those trust RepUp’s katori, or take a photo.
          </Callout>
        </div>
      </Section>

      <Section
        kicker="No katori in sight"
        title="Estimating portion sizes with your hand"
        intro="At a friend’s place, a wedding or a hostel mess, you won’t have your own katori. Your hand is a rough stand-in. Hands vary, so treat these as rough."
      >
        <Cards
          cols={4}
          items={[
            { tag: 'Thumb tip', title: '≈ 1 teaspoon', body: 'Ghee is 45 kcal a teaspoon, oil 44, butter 37. The dollop on a paratha counts.' },
            { tag: 'Cupped hand', title: '≈ 1 handful', body: 'Peanuts: 30 g, 170 kcal. Almonds: 28 g, 162 kcal. Easy to eat three handfuls straight from the packet.' },
            { tag: 'Palm', title: '≈ 100 g of chicken or paneer', body: 'A piece the size and thickness of your palm. Paneer 100 g is 265 kcal, cooked chicken breast 165.' },
            { tag: 'Fist', title: '≈ a katori-sized heap', body: 'For rice or poha on a plate. One fist-sized heap of rice: log 1 katori, 195 kcal.' },
          ]}
        />
      </Section>

      <Split
        kicker="Backup plan"
        title="When you can’t count servings, take a photo."
        mock={<PhoneMock screen="food-photo" theme="light" />}
      >
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            A thali with six things on it. A biryani at a wedding. A plate someone else served. Take a photo in Add food and RepUp lists
            each food with its grams and calories in about 5 seconds.
          </p>
          <p>
            The grams are a guess from the picture, so fix any that look off with − / + before you add. 10 photos a day, and the photo is
            never saved. More on the <A href="/food-photo-calorie-counter">food photo calorie counter</A>.
          </p>
          <p>
            Packets are easier still: the weight is on the label. <A href="/barcode-calorie-scanner">Scan the barcode</A> and log the grams
            you ate.
          </p>
        </div>
      </Split>

      <Section tone="dark" width="narrow" kicker="Honest limits" title="Where counting without a scale goes wrong">
        <ul className="flex flex-col gap-6 text-[17px] leading-relaxed text-white/75">
          <li>
            <h3 className="font-semibold text-white">Raw vs cooked</h3>
            100 g of raw rice is 360 kcal. 100 g of cooked rice is 130. Log what is on your plate, cooked, by the katori. The full story is
            in{' '}
            <Link href="/blog/raw-vs-cooked-food-weight-calories" className={darkLink}>
              raw vs cooked weight
            </Link>
            .
          </li>
          <li>
            <h3 className="font-semibold text-white">Oil you can’t see</h3>
            The tadka doesn’t show in a katori. For home-cooked dishes, pick less, normal or extra oil in RepUp.
          </li>
          <li>
            <h3 className="font-semibold text-white">Heaped vs level</h3>
            A heaped katori of rice can be far more than a level one. Pick one way of serving and stick to it.
          </li>
          <li>
            <h3 className="font-semibold text-white">Servings are averages</h3>
            Your katori and your mother’s roti may not match RepUp’s. If your weight hasn’t moved in 3 to 4 weeks, check a few staples
            with the milk-packet trick, or weigh them once at a friend’s place.
          </li>
        </ul>
        <p className="mt-10 text-white/60">
          Want the full method for home food, with the oil maths? Read{' '}
          <Link href="/how-to-count-calories-indian-food" className={darkLink}>
            how to count calories in Indian food
          </Link>
          .
        </p>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="No scale. No problem." body="Log by katori, roti and glass. Free, no ads, made for Indian food." cta="Start free" />
    </LandingShell>
  );
}
