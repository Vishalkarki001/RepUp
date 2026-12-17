import type { TocItem } from '../article';
import type { Faq } from '../seo';
import { A, Callout, DataTable } from '../kit';

/** /blog/chai-calories. Every number is from RepUp's food list (src/lib/food/foods.ts). */

export const toc: TocItem[] = [
  { id: 'calories-in-one-cup', label: 'Calories in one cup of chai' },
  { id: 'three-cups-a-day', label: 'What 3 cups a day add up to' },
  { id: 'milk', label: 'Toned vs full-cream milk' },
  { id: 'biscuits-with-chai', label: 'The biscuits that come with it' },
  { id: 'cut-chai-calories', label: 'Cutting it without giving up chai' },
  { id: 'log-chai-in-repup', label: 'How to log chai in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'How many calories are in 1 cup of tea with milk and sugar?',
    a: 'About 75 kcal for a 150 ml cup of chai made with milk and sugar, going by RepUp’s food list. A bigger mug or a mostly-milk chai will be more.',
  },
  {
    q: 'How many calories are in tea without sugar?',
    a: 'About 45 kcal for a 150 ml cup of chai with milk and no sugar. The 30 kcal difference is the sugar.',
  },
  {
    q: 'Is chai bad for weight loss?',
    a: 'Not by itself. Three cups with sugar are about 225 kcal a day; if that fits inside your calorie target, it’s fine. The problem is usually the uncounted cups and the biscuits that come with them.',
  },
  {
    q: 'How many calories are in coffee with milk and sugar?',
    a: 'About 75 kcal for a 150 ml cup, the same as chai with milk and sugar in RepUp’s list. A large mug holds more, so it has more.',
  },
  {
    q: 'Does gud (jaggery) chai have fewer calories than sugar chai?',
    a: 'Barely. Jaggery is about 383 kcal per 100 g and white sugar about 387, so a spoon of either adds nearly the same calories.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        One cup (150 ml) of chai with milk and sugar is about 75 kcal. Without sugar, about 45. Three cups a day come to 225 kcal, which
        is 1,575 kcal a week and 6,750 kcal over a 30-day month. Chai itself is fine. It’s the sugar, the biscuits and the cups nobody
        counts that add up.
      </p>

      <h2 id="calories-in-one-cup">Calories in one cup of chai</h2>
      <p>These are the numbers from RepUp’s food list for a normal 150 ml cup, the size of a regular home teacup.</p>
      <DataTable
        head={['Drink (1 cup, 150 ml)', 'Calories', 'Protein', 'Carbs', 'Fat']}
        highlight={1}
        rows={[
          ['Chai, milk + sugar', '75 kcal', '2.4 g', '11.1 g', '2.4 g'],
          ['Chai, milk, no sugar', '45 kcal', '2.4 g', '3.6 g', '2.4 g'],
          ['Coffee, milk + sugar', '75 kcal', '2.4 g', '11.1 g', '2.4 g'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values)."
      />
      <p>
        The 30 kcal gap between the two chais is 7.5 g of carbs (11.1 − 3.6), and that’s the sugar: a little under two level
        teaspoons. One level teaspoon of sugar is about 4 g, or 15 kcal.
      </p>
      <p>
        Milky coffee comes out the same, 75 kcal a cup. The catch is the cup. A 250 ml mug of the same chai is 125 kcal, because the
        list works at 50 kcal per 100 ml (250 ÷ 100 × 50 = 125).
      </p>

      <h2 id="three-cups-a-day">What 3 cups a day add up to</h2>
      <p>Three cups is a normal day for a lot of us: morning, office, evening. Here is the plain arithmetic.</p>
      <DataTable
        head={['3 cups a day', 'With sugar', 'Without sugar', 'Difference']}
        highlight={3}
        rows={[
          ['Per day', '225 kcal', '135 kcal', '90 kcal'],
          ['Per week (× 7)', '1,575 kcal', '945 kcal', '630 kcal'],
          ['Per month (× 30)', '6,750 kcal', '4,050 kcal', '2,700 kcal'],
        ]}
        caption="3 × 75 = 225 and 3 × 45 = 135 kcal a day. Source: RepUp’s food list (IFCT / USDA values)."
      />
      <p>
        6,750 sounds big because it’s a month. A fairer way to see it: on a 2,000 kcal day, three sugary chais are about 11% of
        everything you eat (225 ÷ 2,000). That’s not a reason to quit chai. It’s a reason to count it, because 11% is easily the
        difference between eating at your target and eating a bit over it every day.
      </p>

      <h2 id="milk">Toned vs full-cream milk</h2>
      <p>
        The numbers above are for a typical home chai. If your house uses full-cream milk, or makes chai with very little water, the cup
        will be higher. The milk itself:
      </p>
      <DataTable
        head={['Milk', 'Per 100 ml', '1 glass (250 ml)']}
        highlight={2}
        rows={[
          ['Full cream', '86 kcal', '215 kcal'],
          ['Toned', '58 kcal', '145 kcal'],
          ['Double toned', '45 kcal', '113 kcal'],
          ['Skimmed', '35 kcal', '88 kcal'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values)."
      />
      <p>
        So every 100 ml of milk that goes into the pan costs about 28 kcal more as full cream than as toned (86 − 58). If you drink
        plain milk too, a glass of full cream is 70 kcal more than a glass of toned (215 − 145).
      </p>

      <h2 id="biscuits-with-chai">The biscuits that come with it</h2>
      <p>Chai rarely comes alone. From the same list, per biscuit:</p>
      <ul>
        <li>Marie biscuit (7 g): 31 kcal</li>
        <li>Glucose biscuit (6 g): 27 kcal</li>
        <li>Cream biscuit (12 g): 59 kcal</li>
      </ul>
      <p>
        Two Marie with each of three cups is 6 × 31 = 186 kcal a day, close to the chai itself. Two cream biscuits each time is 6 × 59 =
        354 kcal, more than the three cups of chai. One sitting of chai with two Marie is 75 + 62 = 137 kcal. Three sittings, 411.
      </p>
      <p>
        And the 5 pm samosa with chai is a different league: 75 + 248 = 323 kcal for one cup and one samosa.
      </p>

      <h2 id="cut-chai-calories">Ways to cut it without giving up chai</h2>
      <ul>
        <li>
          <b>Cut sugar half a spoon at a time.</b> Going from two teaspoons to one saves about 15 kcal a cup. Over three cups that’s 45 a
          day, or 1,350 in a 30-day month (45 × 30). Going slowly keeps the taste change small.
        </li>
        <li>
          <b>Make one cup sugar-free.</b> Keep the morning one as it is and drop the sugar in the office cup. That saves 30 kcal a day,
          900 a month.
        </li>
        <li>
          <b>Watch the cup size.</b> A 150 ml cup is 75 kcal. A 250 ml mug is 125. Same chai.
        </li>
        <li>
          <b>Toned or double-toned milk</b> if your house uses full cream.
        </li>
        <li>
          <b>Decide the biscuits before the packet opens.</b> Two, on a plate. Eating from the packet is how six becomes ten.
        </li>
        <li>
          <b>Gud isn’t a calorie fix.</b> Jaggery is 383 kcal per 100 g and sugar 387. Use whichever you like the taste of, but count it
          the same.
        </li>
      </ul>

      <h2 id="log-chai-in-repup">How to log chai in RepUp</h2>
      <p>
        In RepUp, search “chai” or “tea” and pick with sugar or without. The default serving is a 150 ml cup; if yours is a big mug,
        change the ml and the calories follow. Biscuits are in the list too, so add them in the same go. If your morning is the same
        every day, “same meal as yesterday” copies the whole breakfast in one tap.
      </p>
      <p>
        The <A href="/food-diary-app">food diary</A> shows your day meal by meal, so the evening chai and biscuits sit right next to
        lunch and dinner where you can see them. If you want to know where your daily target comes from, the{' '}
        <A href="/calorie-calculator">calorie calculator</A> works it out, and the <A href="/calories/chai-milk-sugar">chai calories</A>{' '}
        page has the full nutrients.
      </p>
      <Callout tone="note" title="The honest limit">
        75 kcal is a typical cup. Your chai depends on how much milk, how much sugar and how big the cup is, so treat it as a good
        estimate, not a lab number. For snacks that go with chai, see{' '}
        <A href="/healthy-indian-snacks-for-weight-loss">healthy Indian snacks</A>; for why the oil in the samosa matters, read{' '}
        <A href="/blog/oil-ghee-hidden-calories">the tadka tax</A>.
      </Callout>
    </>
  );
}
