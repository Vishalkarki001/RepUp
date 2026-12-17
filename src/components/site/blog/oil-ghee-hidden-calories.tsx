import type { TocItem } from '../article';
import type { Faq } from '../seo';
import { A, Callout, DataTable } from '../kit';

/**
 * /blog/oil-ghee-hidden-calories. Every number is from RepUp's food list
 * (src/lib/food/foods.ts); the less / extra oil numbers come from
 * OIL_FAT_PER_100G in src/lib/food/core.ts (±3 g fat per 100 g).
 */

export const toc: TocItem[] = [
  { id: 'oil-ghee-butter-per-spoon', label: 'Calories in 1 tsp of oil, ghee, butter' },
  { id: 'tadka-calories', label: 'How much a tadka adds' },
  { id: 'same-dish-different-oil', label: 'Dal, roti and sabzi: with and without' },
  { id: 'one-meal', label: 'What it does to one meal' },
  { id: 'use-less-oil', label: 'Using less without eating boiled food' },
  { id: 'log-in-repup', label: 'How to log oil in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'How many calories are in 1 tsp of ghee?',
    a: 'One level teaspoon of ghee (5 g) is about 45 kcal, all of it from fat. One tablespoon (13 g) is about 117 kcal.',
  },
  {
    q: 'Does ghee have more calories than oil?',
    a: 'Almost the same. A teaspoon of ghee is about 45 kcal and a teaspoon of cooking oil about 44 kcal. Butter is lower, about 37 kcal a teaspoon, because part of it is water.',
  },
  {
    q: 'How many calories does a tadka add to dal?',
    a: 'A tadka made with 2 tsp of oil adds 88 kcal to the whole pot. In RepUp’s food list, a katori of dal tadka is 188 kcal against 135 kcal for plain cooked dal, so about 53 kcal more per katori.',
  },
  {
    q: 'How many calories are in a roti with ghee?',
    a: 'About 142 kcal for a 44 g roti with ghee, against 106 kcal for a plain 40 g roti. The ghee adds roughly 36 kcal per roti.',
  },
  {
    q: 'How much oil is in a katori of sabzi?',
    a: 'It depends on the cook. In RepUp’s list a katori (150 g) of lauki sabzi has 6 g of fat and bhindi masala 11.6 g, which is a little over 1 tsp and a little over 2 tsp of oil.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        One teaspoon of cooking oil is 44 kcal and one teaspoon of ghee is 45 kcal. On its own that’s small, but a normal tadka uses
        two teaspoons or more, a roti with ghee carries about 36 kcal more than a plain one, and a katori of dal tadka has 53 kcal more
        than plain dal. In home food, oil is the biggest source of hidden calories: the number nobody writes down.
      </p>
      <p>
        All numbers here are from RepUp’s own food list, which uses IFCT (the Indian Food Composition Tables) and USDA values. Every
        kitchen cooks differently, so read the dish numbers as a typical recipe, not as your mother’s exact one.
      </p>

      <h2 id="oil-ghee-butter-per-spoon">Calories in 1 tsp of oil, ghee and butter</h2>
      <p>
        Fat has 9 kcal per gram. Protein and carbs have 4. Cooking oil is pure fat, so 100 g of it is 884 kcal. Ghee is almost pure fat
        too (99.8 g per 100 g). Butter has some water in it, which is why a teaspoon of butter comes out lower.
      </p>
      <DataTable
        head={['Fat', 'Spoon', 'Weight', 'Calories']}
        highlight={3}
        rows={[
          ['Cooking oil', '1 tsp', '5 g', '44 kcal'],
          ['Cooking oil', '1 tbsp', '14 g', '124 kcal'],
          ['Ghee', '1 tsp', '5 g', '45 kcal'],
          ['Ghee', '1 tbsp', '13 g', '117 kcal'],
          ['Butter', '1 tsp', '5 g', '37 kcal'],
          ['Butter', '1 tbsp', '14 g', '103 kcal'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values). Level spoons; a heaped spoon holds more."
      />
      <p>
        Most of us don’t measure oil. We pour from the bottle, andaaz se. That’s fine for taste. For calories, the pour is where the
        guessing starts, because the gap between “a little” and “a little more” is easily a tablespoon.
      </p>

      <h2 id="tadka-calories">How many calories does a tadka add?</h2>
      <p>Take one pot and do the sums.</p>
      <ul>
        <li>Dal tadka with 2 tsp oil: 2 × 44 = 88 kcal.</li>
        <li>The same tadka in ghee: 2 × 45 = 90 kcal.</li>
        <li>A sabzi started with 2 tbsp oil: 2 × 124 = 248 kcal.</li>
      </ul>
      <p>
        That pot is shared. If the dal feeds four people, each plate gets 88 ÷ 4 = 22 kcal from the tadka. Not much. The sabzi with 2
        tbsp of oil works out to 248 ÷ 4 = 62 kcal each. Also not dramatic.
      </p>
      <p>
        The trouble is that it happens in every dish, at every meal, every day. And the ladle doesn’t split it evenly. The last katori
        scraped from the bottom of the kadhai usually has more oil in it than the first one served.
      </p>

      <h2 id="same-dish-different-oil">Same dal, three calorie counts</h2>
      <p>Dal shows it most clearly. Here is one katori (150 g) of three common dals.</p>
      <DataTable
        head={['Dish (1 katori, 150 g)', 'Fat', 'Calories', 'vs plain dal']}
        highlight={2}
        rows={[
          ['Dal, plain cooked', '1.8 g', '135 kcal', '–'],
          ['Dal tadka / dal fry', '6.9 g', '188 kcal', '+53 kcal'],
          ['Dal makhani', '12.8 g', '240 kcal', '+105 kcal'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values), typical home or restaurant recipes."
      />
      <p>
        Going from plain dal to dal tadka adds 5.1 g of fat (6.9 − 1.8). At 9 kcal a gram that’s about 46 kcal, roughly one teaspoon of
        oil or ghee per katori. The small rest of the gap comes from the other ingredients. Dal makhani has 11 g more fat than plain dal
        (12.8 − 1.8), which is 99 kcal. That’s the butter and cream.
      </p>

      <h3>Roti: plain vs with ghee</h3>
      <p>
        A plain roti (40 g) is 106 kcal with 1 g of fat. A roti with ghee (44 g) is 142 kcal with 5 g of fat. The 36 kcal gap is 4 g of
        ghee, a bit less than a teaspoon. Four ghee rotis at dinner: 4 × 36 = 144 kcal more than four plain ones. That’s more than a
        whole extra plain roti, hidden in the shine on top.
      </p>

      <h3>Sabzi: most of the calories are the oil</h3>
      <p>
        A katori of lauki sabzi is 90 kcal with 6 g of fat. 6 × 9 = 54 kcal, so 60% of a “light” lauki sabzi comes from the oil. Bhindi
        masala is 165 kcal a katori with 11.6 g of fat: 11.6 × 9 = 104 kcal, about 63% from fat. The vegetable is light. The kadhai isn’t.
      </p>

      <h2 id="one-meal">What it does to one ordinary meal</h2>
      <p>Same lunch, cooked two ways: three rotis, a katori of dal and a katori of lauki sabzi.</p>
      <ul>
        <li>
          <b>Light hand:</b> 3 plain rotis (3 × 106 = 318) + plain dal (135) + lauki sabzi, normal oil (90) = <b>543 kcal</b>.
        </li>
        <li>
          <b>Heavy hand:</b> 3 ghee rotis (3 × 142 = 426) + dal tadka (188) + lauki sabzi with extra oil (131) = <b>745 kcal</b>.
        </li>
      </ul>
      <p>
        Same food on the plate, 202 kcal apart (745 − 543), and almost all of it is fat. Do that at lunch and dinner and you have about
        400 kcal a day that a food diary without oil would never show.
      </p>

      <h2 id="use-less-oil">Using less oil without eating boiled food</h2>
      <p>You don’t need to cook without fat. Food needs some fat to taste like food. A few things that actually help:</p>
      <ul>
        <li>
          <b>Measure once.</b> For one week, put oil in the kadhai with a spoon instead of the bottle. You’ll learn what your normal
          pour really is.
        </li>
        <li>
          <b>Tadka with a spoon.</b> Two teaspoons in a small tadka pan go a long way for a pot of dal.
        </li>
        <li>
          <b>Ghee in one place.</b> On the dal or on the roti, not both.
        </li>
        <li>
          <b>Take the top katori.</b> In curries, the oil floats and collects. Serving from the top or skimming the layer helps.
        </li>
        <li>
          <b>Save the rich ones.</b> Dal makhani and paneer butter masala (345 kcal a katori) are for days you plan for, not the daily
          tiffin.
        </li>
      </ul>

      <h2 id="log-in-repup">How to log oil in RepUp</h2>
      <p>
        You don’t have to measure every drop. In RepUp, home-cooked dishes that usually have oil (dal tadka, bhindi masala, lauki sabzi,
        parathas and more) show an <b>Oil / ghee in it</b> choice: less, normal or extra. Normal is the typical recipe. Less or extra
        moves a 150 g katori by about 40 kcal either way (4.5 g of fat). Bhindi masala, for example, is 125, 165 or 206 kcal a katori.
      </p>
      <p>
        If you did something unusual, like ghee poured over a paratha, add the fat as its own item: search “ghee”, pick 1 tsp and change
        it to 2. The <A href="/home-cooked-food-calorie-counter">home-cooked food calorie counter</A> page shows how logging ghar ka khana
        works, and the <A href="/calories/ghee">ghee</A> and <A href="/calories/cooking-oil">cooking oil</A> pages have the full
        nutrients.
      </p>
      <Callout tone="note" title="The honest limit">
        These are estimates. RepUp marks home-cooked dishes with ~ because no two kitchens cook alike, and oil is the biggest reason.
        A <A href="/food-photo-calorie-counter">food photo</A> can’t see oil soaked into a sabzi either, so check the grams and add the
        ghee yourself if there was a lot. For why different apps disagree on the same dal, read{' '}
        <A href="/blog/why-calorie-apps-show-different-numbers">why calorie apps show different numbers</A>.
      </Callout>
    </>
  );
}
