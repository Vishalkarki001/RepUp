import type { TocItem } from '../article';
import type { Faq } from '../seo';
import { A, Callout, DataTable } from '../kit';

/**
 * /blog/why-calorie-apps-show-different-numbers. Numbers from RepUp's food
 * list (src/lib/food/foods.ts); the 4-4-9 check is `believable()` in
 * src/lib/food/core.ts (within 20%, or 20 kcal for small numbers; nothing
 * over ~900 kcal per 100 g).
 */

export const toc: TocItem[] = [
  { id: 'recipe', label: 'Reason 1: the recipe is different' },
  { id: 'raw-or-cooked', label: 'Reason 2: raw vs cooked entries' },
  { id: 'serving-size', label: 'Reason 3: what “1 serving” means' },
  { id: 'wrong-labels', label: 'Reason 4: wrong user-entered labels' },
  { id: 'four-four-nine', label: 'The 4-4-9 check' },
  { id: 'what-to-do', label: 'What to do about it' },
  { id: 'log-in-repup', label: 'How RepUp handles it' },
];

export const faqs: Faq[] = [
  {
    q: 'Why do calorie apps show different numbers for the same food?',
    a: 'Mostly because they mean different things by the same name: a different recipe, raw instead of cooked weight, a bigger serving, or a label someone typed in wrong. The food is the same; the entry isn’t.',
  },
  {
    q: 'Which calorie counter is the most accurate?',
    a: 'For home-cooked Indian food, none is exact, because every kitchen uses different oil and portions. What matters more is picking one sensible entry for each food and logging it the same way every time.',
  },
  {
    q: 'What is the 4-4-9 rule for calories?',
    a: 'Protein and carbs give about 4 kcal per gram and fat about 9. Multiply and add them up, and you should land close to the calories on the label; if not, one of the numbers is wrong.',
  },
  {
    q: 'Should I log dal raw or cooked?',
    a: 'Either works if the entry matches what you weighed. Raw toor dal is 343 kcal per 100 g and cooked plain dal 90, so cooked weight must go with a cooked entry.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        Two calorie apps disagree on the same dal because their entries aren’t the same dal. One uses plain dal, another dal tadka with
        a spoon of oil in it, another weighs it raw, another calls a bigger bowl “1 serving”, and some entries were typed in wrong by a
        user. In RepUp’s food list a katori of dal is 135, 188 or 240 kcal depending only on which dal it is.
      </p>

      <h2 id="recipe">Reason 1: the recipe is different</h2>
      <p>
        “Dal” is not one food. Here are three, all one katori (150 g), from the same list, checked the same way:
      </p>
      <DataTable
        head={['1 katori (150 g)', 'Calories', 'Protein', 'Carbs', 'Fat']}
        highlight={1}
        rows={[
          ['Dal, plain cooked', '135 kcal', '8.7 g', '21 g', '1.8 g'],
          ['Dal tadka / dal fry', '188 kcal', '9 g', '22.5 g', '6.9 g'],
          ['Dal makhani', '240 kcal', '9 g', '22.5 g', '12.8 g'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values)."
      />
      <p>
        Protein and carbs barely move. Fat goes from 1.8 g to 12.8 g, and that alone is 99 kcal (11 × 9). So when one app says 130 and
        another says 240 for “dal”, they can both be right. They just picked different dals. The same is true for sabzi, curries and
        anything else made in a kadhai, and it’s why the oil matters so much (more in{' '}
        <A href="/blog/oil-ghee-hidden-calories">the tadka tax</A>).
      </p>

      <h2 id="raw-or-cooked">Reason 2: raw vs cooked entries</h2>
      <p>
        Dal and rice soak up water when they cook, so 100 g of cooked dal holds far less dal than 100 g of raw dal.
      </p>
      <ul>
        <li>Toor dal, raw: 343 kcal per 100 g. Plain cooked dal: 90 kcal per 100 g.</li>
        <li>Rice, raw: 360 kcal per 100 g. Cooked white rice: 130 kcal per 100 g.</li>
      </ul>
      <p>
        Put a 150 g katori of cooked dal under a raw dal entry and you get 150 × 3.43 = about 515 kcal instead of 135. Almost four times
        too much. The same mistake with rice: 540 kcal instead of 195. When a search shows both, with names like “dal” and “toor dal”, this is
        a very easy mistake to make. The full explanation, with chicken and poha too, is in{' '}
        <A href="/blog/raw-vs-cooked-food-weight-calories">raw vs cooked weight</A>.
      </p>

      <h2 id="serving-size">Reason 3: what “1 serving” means</h2>
      <p>
        A serving has no fixed size. RepUp’s katori is 150 g. A small home katori might hold 100 g. An app built around American
        portions may use a cup, which is about 240 ml. Same plain dal at 90 kcal per 100 g:
      </p>
      <ul>
        <li>Small katori, 100 g: 90 kcal</li>
        <li>RepUp katori, 150 g: 135 kcal</li>
        <li>A 240 g “cup”: 216 kcal (2.4 × 90)</li>
      </ul>
      <p>
        Three “1 serving of dal” entries, 90 to 216 kcal, and none of them is wrong. Always look at the grams behind the serving, not the
        serving name.
      </p>

      <h2 id="wrong-labels">Reason 4: wrong user-entered labels</h2>
      <p>
        Many food databases let users add packaged foods. That’s how they grow fast, and also how mistakes get in. The common ones:
      </p>
      <ul>
        <li>
          <b>kJ typed as kcal.</b> Packs print energy in both. A Marie-type biscuit is 447 kcal per 100 g, which is 1,870 kJ (447 ×
          4.184). Type 1,870 in the kcal box and the food is four times too heavy.
        </li>
        <li>
          <b>Per 100 g saved as per serving.</b> The same biscuit is 31 kcal each (7 g). Save 447 as “per biscuit” and two biscuits
          with chai become 894 kcal instead of 62.
        </li>
        <li>
          <b>Fibre counted differently.</b> Some countries include fibre in the carbs line and some don’t, and fibre gives fewer
          calories than other carbs. Imported packs can look off by a little for this reason alone.
        </li>
      </ul>
      <p>
        Food tables differ too. IFCT measures Indian samples; USDA measures American ones. The same food can come out a little
        apart. That’s normal and too small to worry about.
      </p>

      <h2 id="four-four-nine">The 4-4-9 check that catches bad data</h2>
      <p>
        Protein and carbs give about 4 kcal per gram, fat about 9. So you can check any entry or label yourself: multiply, add, and
        compare with the calories it claims.
      </p>
      <ul>
        <li>
          <b>Dal tadka, per 100 g:</b> 6 g protein × 4 = 24, 15 g carbs × 4 = 60, 4.6 g fat × 9 = 41.4. Total 125.4. The list says 125.
          It matches.
        </li>
        <li>
          <b>Marie-type biscuit, per 100 g:</b> 7.5 × 4 = 30, 75 × 4 = 300, 13 × 9 = 117. Total 447. The list says 447. It matches.
        </li>
        <li>
          <b>The same biscuit with the kJ mistake:</b> the macros still add up to 447, but the entry says 1,870. Off by more than 1,400
          kcal. Something is wrong.
        </li>
      </ul>
      <p>
        One more quick test: nothing can have more than about 900 kcal per 100 g, because pure fat is 9 × 100 = 900. Oil is 884. If an
        entry says a namkeen is 1,100 kcal per 100 g, it’s wrong.
      </p>
      <p>
        Real foods don’t land exactly on the sum, because of fibre and rounding, so allow some room. RepUp allows 20% (or 20 kcal for
        very small numbers) and rejects anything further off.
      </p>

      <h2 id="what-to-do">What to do about it</h2>
      <ol>
        <li>
          <b>Pick one entry per food and stick with it.</b> If your dal at home is a tadka dal, log dal tadka every time. Being
          consistently a little off still shows you the trend.
        </li>
        <li>
          <b>Match raw with raw, cooked with cooked.</b> Weighed it after cooking? Use the cooked entry.
        </li>
        <li>
          <b>Check the grams, not the serving name.</b> Weigh your own katori once, full, and you’ll know what “1 katori” means in your
          house.
        </li>
        <li>
          <b>Run the 4-4-9 check</b> on any packaged food that looks odd.
        </li>
        <li>
          <b>Let your weight be the referee.</b> If you eat “at target” for three weeks and the scale doesn’t move the way you expected,
          adjust your target, not your app.
        </li>
      </ol>

      <h2 id="log-in-repup">How RepUp handles it</h2>
      <p>
        RepUp’s built-in list (2,400+ foods, from IFCT, the Indian Nutrient Databank, USDA and recipes) uses Indian servings with the grams
        shown: 1 roti (40 g), 1 katori (150 g). Raw and cooked versions are separate foods with clear names. Every food has to pass the
        4-4-9 check, including packs people add from a label and results from Open Food Facts, so a kJ-for-kcal mistake can’t get in.
        Home-cooked dishes that use oil have a less / normal / extra choice, so your dal can be your dal.
      </p>
      <p>
        The <A href="/macro-tracker-app">macro tracker</A> page shows the protein, carbs and fat view, and{' '}
        <A href="/blog/how-to-read-nutrition-label-india">how to read a nutrition label</A> covers the pack side.
      </p>
      <Callout tone="note" title="The honest limit">
        RepUp’s home-cooked dishes are estimates too, marked with ~. A check like 4-4-9 catches broken numbers; it can’t know how much
        ghee went into your dal. Consistency is what makes any calorie count useful.
      </Callout>
    </>
  );
}
