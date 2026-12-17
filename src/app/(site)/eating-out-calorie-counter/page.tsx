import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /eating-out-calorie-counter: restaurant and street food in RepUp.
 * Claims only from FOOD_FACTS (src/lib/site.ts). Every number is RepUp's food list
 * (src/lib/food/foods.ts); "extra oil" is RepUp's own setting (+3 g fat per 100 g,
 * src/lib/food/core.ts), only for dishes with the oil flag.
 * Main keywords: eating out calorie counter, restaurant food calories India,
 * calories in restaurant food, biryani / butter chicken calories.
 */

const PATH = '/eating-out-calorie-counter';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Eating Out Calorie Counter: Restaurant Food Calories | RepUp',
  description:
    'Eating out calorie counter for Indian restaurant food: biryani, butter chicken, naan, dosa and momos, with the extra oil counted. Log by photo or search, free.',
  keywords: [
    'eating out calorie counter',
    'restaurant food calories India',
    'calories in restaurant food',
    'chicken biryani calories per plate',
    'butter chicken calories',
    'butter naan calories',
    'paneer butter masala calories',
    'chole bhature calories',
    'momos calories per plate',
    'how to count calories when eating out',
    'dhaba food calories',
  ],
});

/** [dish, slug for /calories/<slug>, serving, kcal normal, kcal with extra oil (null = no oil setting), protein g]. */
const MENU: [string, string, string, number, number | null, number][] = [
  ['Chicken biryani', 'chicken-biryani', '1 plate (300 g)', 570, 651, 27],
  ['Mutton biryani', 'mutton-biryani', '1 plate (300 g)', 630, 711, 28.5],
  ['Veg biryani', 'veg-biryani', '1 plate (300 g)', 510, 591, 11.4],
  ['Butter chicken', 'butter-chicken', '1 katori (150 g)', 317, 357, 19.5],
  ['Paneer butter masala', 'paneer-butter-masala', '1 katori (150 g)', 345, 386, 12.8],
  ['Kadai paneer', 'kadai-paneer', '1 katori (150 g)', 285, 326, 13.5],
  ['Dal makhani', 'dal-makhani', '1 katori (150 g)', 240, 281, 9],
  ['Chole', 'chole-chana-masala', '1 katori (150 g)', 225, 266, 9.8],
  ['Butter naan', 'butter-naan', '1 naan (100 g)', 320, null, 8.5],
  ['Tandoori roti', 'tandoori-roti', '1 roti (60 g)', 156, null, 5.1],
  ['Bhatura', 'bhatura', '1 bhatura (90 g)', 297, null, 6.3],
  ['Masala dosa', 'masala-dosa', '1 dosa (200 g)', 370, 424, 7.6],
  ['Chicken momos (steamed)', 'chicken-momos-steamed', 'plate of 6 (150 g)', 261, null, 12],
  ['Veg momos (steamed)', 'veg-momos-steamed', 'plate of 6 (150 g)', 240, null, 6.8],
  ['Tandoori chicken', 'tandoori-chicken', '1 piece (100 g)', 193, null, 25],
  ['Veg chowmein', 'veg-noodles-chowmein', '1 plate (250 g)', 405, 473, 10],
  ['Pav bhaji (bhaji only)', 'pav-bhaji-bhaji-only', '1 plate (200 g)', 262, 316, 5.2],
  ['Gulab jamun', 'gulab-jamun', '1 piece (40 g)', 133, null, 1.6],
];

/** Whole meals, added up from MENU and the food list. */
const MEALS: { title: string; lines: [string, number][]; note: string }[] = [
  {
    title: 'Butter chicken night',
    lines: [
      ['Butter chicken, 1 katori', 317],
      ['Butter naan × 2', 640],
    ],
    note: 'With extra oil on the curry: 997 kcal.',
  },
  {
    title: 'Sunday chole bhature',
    lines: [
      ['Bhatura × 2', 594],
      ['Chole, 1 katori', 225],
    ],
    note: 'Onion, pickle and a lassi (223 kcal) not included.',
  },
  {
    title: 'Masala dosa breakfast',
    lines: [
      ['Masala dosa', 370],
      ['Sambar, 1 katori', 105],
      ['Coconut chutney, 2 tbsp', 60],
    ],
    note: 'Ask for the sambar refill and add a katori each time.',
  },
  {
    title: 'Pav bhaji, buttered pav',
    lines: [
      ['Bhaji, 1 plate', 262],
      ['Pav × 2', 230],
      ['Butter on the pav, 2 tsp', 74],
    ],
    note: 'Street stalls often add more butter on the bhaji too.',
  },
];

const FAQS: Faq[] = [
  {
    q: 'How many calories are in a plate of chicken biryani?',
    a: 'About 570 kcal for a 300 g plate in RepUp’s food list, with 27 g protein. With extra oil, which is common in restaurant biryani, it is about 651 kcal. Half a plate is about 285 kcal.',
  },
  {
    q: 'How many calories are in butter chicken with naan?',
    a: 'A katori (150 g) of butter chicken is about 317 kcal and one butter naan about 320 kcal, so a katori with 2 naan comes to about 957 kcal. With 2 tandoori roti instead, it is about 629 kcal.',
  },
  {
    q: 'Is restaurant food higher in calories than home food?',
    a: 'Usually, yes. Restaurants use more oil, butter and cream, and the bowl is often bigger than a home katori. In RepUp, set the oil to extra for curries and log the bowl as 1.5 or 2 katori if it is large.',
  },
  {
    q: 'How do I count calories when eating out?',
    a: 'Take a photo of the plate or search each dish, set the oil to extra, and log naan, roti and rice as separate items. When unsure, round up. One meal out won’t undo a good week.',
  },
  {
    q: 'How many calories are in a plate of momos?',
    a: 'Six steamed chicken momos (150 g) are about 261 kcal with 12 g protein, and six veg momos about 240 kcal. Fried momos and the mayo dip add more on top.',
  },
  {
    q: 'Does the food photo work on restaurant food?',
    a: 'Yes, it is one of the best uses for it. Each dish gets its own row with grams and calories in about 5 seconds. It can’t see butter inside a curry, so check the grams and round up if the gravy looks rich.',
  },
];

const STEPS = [
  {
    title: 'Photo or search',
    body: 'Snap the table before you start, or search “butter chicken”, “biryani”, “dosa”. Hindi and Hinglish names work.',
  },
  {
    title: 'Set the oil to extra',
    body: 'Curries, biryani and dosa have a less / normal / extra oil setting. For a restaurant, pick extra. It adds about 40 kcal a katori.',
  },
  {
    title: 'Count the breads one by one',
    body: 'Each naan, roti and bhatura is its own item. Two butter naan are 640 kcal, often more than the curry.',
  },
];

export default function EatingOutCalorieCounterPage() {
  return (
    <LandingShell
      path={PATH}
      accent="violet"
      jsonLd={[
        appLd('Free calorie counter for eating out: restaurant and street food like biryani, butter chicken, naan and momos, logged by photo or search with an extra-oil setting.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Eating out calorie counter'),
        howToLd('How to log a restaurant meal in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Eating out · restaurant and street food"
        title={
          <>
            An eating out calorie counter for <Hl>biryani, butter chicken and naan.</Hl>
          </>
        }
        intro="Office canteen, highway dhaba, the Saturday biryani: eating out is where most people stop logging. Take a photo of the table or search the dish, set the oil to extra, and it’s in your diary."
        cta="Start free"
        secondary={{ href: '#menu', label: 'See the dish list' }}
        bullets={['Photo or search', 'Extra-oil setting', 'Free, no ads']}
        mock={<PhoneMock screen="food-photo" />}
      />

      <ShortAnswer label="How many calories are in restaurant food?">
        Usually more than the same dish at home, mostly from oil, butter and cream. A plate of chicken biryani is about 570 kcal, a katori of
        butter chicken about 317 and one butter naan 320. Log the dish, set the oil to extra, and count every naan and roti on its own.
      </ShortAnswer>

      <Section
        id="menu"
        tone="white"
        kicker="The menu, in calories"
        title="Calories in common restaurant dishes in India"
        intro="Standard servings from RepUp’s food list. The extra-oil column is what RepUp shows when you pick extra for that dish."
      >
        <DataTable
          head={['Dish', 'Serving', 'Calories', 'With extra oil', 'Protein']}
          highlight={2}
          minWidth={640}
          rows={MENU.map(([name, slug, serving, kcal, extra, protein]) => [
            <A key={slug} href={`/calories/${slug}`}>
              {name}
            </A>,
            serving,
            `${kcal} kcal`,
            extra === null ? 'add grams' : `${extra} kcal`,
            `${protein} g`,
          ])}
          caption="RepUp’s food list (IFCT / USDA values, typical recipes, marked ~ in the app). “Add grams”: no oil setting for this food, so log a bigger portion if it looks rich."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Every dish has its own page with carbs, fat and other servings. The full list is in the{' '}
          <A href="/calories">Indian food calorie chart</A>.
        </p>
      </Section>

      <Section
        tone="dark"
        kicker="Added up"
        title="What a full meal out comes to"
        intro="Nobody eats one katori of curry on its own. Here are four common orders, line by line."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MEALS.map((m) => {
            const total = m.lines.reduce((s, [, k]) => s + k, 0);
            return (
              <li key={m.title} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <h3 className="font-semibold">{m.title}</h3>
                <ul className="mt-4 flex flex-col gap-2 text-sm text-white/70">
                  {m.lines.map(([label, k]) => (
                    <li key={label} className="flex justify-between gap-3">
                      <span>{label}</span>
                      <span className="tabular-nums">{k}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-white/20 pt-3">
                  <span className="text-sm text-white/60">Total</span>
                  <span className="text-2xl font-semibold text-[color:var(--ac-bright,#1ff27a)] tabular-nums">
                    {total.toLocaleString('en-IN')} <span className="text-sm font-normal text-white/60">kcal</span>
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/50">{m.note}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section kicker="Takes a minute" title="How to log a restaurant meal">
        <Steps steps={STEPS} />
        <p className="mt-8 max-w-2xl text-[#525252]">
          The photo check is free for 10 photos a day and never saves the picture. How it did on four real Indian plates, including chole
          bhature, is in <A href="/blog/food-photo-calorie-counter-test">our food photo test</A>. More on the camera itself:{' '}
          <A href="/food-photo-calorie-counter">food photo calorie counter</A>.
        </p>
      </Section>

      <Section tone="white" width="narrow" kicker="Why it’s higher" title="Why restaurant food has more calories than home food">
        <Prose>
          <p>
            A restaurant cooks for taste, not for your diary. The tadka is heavier, makhani gravies get butter and cream, naan is brushed
            with butter when it comes out of the tandoor, and the bowl is often bigger than the katori at home.
          </p>
          <p>
            Each teaspoon of oil is 44 kcal and each teaspoon of butter 37 kcal. You can’t see them once they are in the gravy. That is why
            the same paneer butter masala can be 345 kcal in one place and a lot more in another.
          </p>
          <h3>Three simple fixes</h3>
          <ul>
            <li>
              <b>Pick extra oil</b> for curries, biryani, dosa and chowmein. RepUp adds 3 g of fat per 100 g, about 40 kcal a katori.
            </li>
            <li>
              <b>Bump the grams</b> for foods with no oil setting, like naan, bhatura and momos. Log 120 g instead of 100 g if it looked
              buttery.
            </li>
            <li>
              <b>Count the bowl honestly.</b> A big restaurant bowl is often 1.5 to 2 katori. Log it that way.
            </li>
          </ul>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="Still an estimate">
            Two restaurants can make the same dish with one spoon of butter or five. RepUp can’t know which. Log your best guess, round up
            when unsure, and let your weekly average do the work. More on this in{' '}
            <A href="/blog/oil-ghee-hidden-calories">how much oil and ghee really add</A>.
          </Callout>
        </div>
      </Section>

      <Section kicker="Same table, lighter plate" title="Easy swaps when you order">
        <Cards
          cols={2}
          items={[
            {
              tag: 'Saves 328 kcal',
              title: 'Tandoori roti instead of butter naan',
              body: 'Two tandoori roti are 312 kcal. Two butter naan are 640. Same curry, much smaller total.',
            },
            {
              tag: '2.5× the protein',
              title: 'Tandoori chicken instead of butter chicken',
              body: 'Two pieces (386 kcal) give 50 g protein. A katori of butter chicken (317 kcal) gives 19.5 g.',
            },
            {
              tag: 'Saves 52 kcal',
              title: 'Dal tadka instead of dal makhani',
              body: 'A katori of dal tadka is 188 kcal against 240 for dal makhani. Small, but it adds up over a month of canteen lunches.',
            },
            {
              tag: 'Saves 285 kcal',
              title: 'Share the biryani',
              body: 'Half a plate of chicken biryani is 285 kcal. Add a katori of plain dahi (90 kcal) and you still feel full.',
            },
          ]}
        />
        <p className="mt-8 max-w-2xl text-[#525252]">
          For home food, the roti and katori sizes, and the oil trick, read{' '}
          <A href="/how-to-count-calories-indian-food">how to count calories in Indian food</A>.
        </p>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Eat out. Still log it." body="Photo, search or quick add. Free, no ads, made for Indian food." cta="Start free" />
    </LandingShell>
  );
}
