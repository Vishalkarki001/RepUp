import type { TocItem } from '../article';
import type { Faq } from '../seo';
import { A, Callout, DataTable } from '../kit';

/**
 * /blog/protein-per-100-calories-indian-foods. Protein per 100 kcal =
 * protein per 100 g ÷ kcal per 100 g × 100, from RepUp's food list
 * (src/lib/food/foods.ts), rounded to one decimal.
 */

export const toc: TocItem[] = [
  { id: 'what-it-means', label: 'What protein per 100 calories means' },
  { id: 'ranked-list', label: 'Indian foods ranked' },
  { id: 'cost-of-25-g', label: 'What 25 g of protein costs in calories' },
  { id: 'paneer-vs-chicken', label: 'Paneer vs chicken' },
  { id: 'vegetarian', label: 'If you’re vegetarian' },
  { id: 'protein-quality', label: 'Not every gram is the same' },
  { id: 'track-protein-in-repup', label: 'How to track it in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'Which Indian food has the most protein per calorie?',
    a: 'Egg whites, at about 21 g of protein per 100 kcal, then whey (about 20 g), cooked chicken breast (about 19 g) and dry soya chunks (about 15 g), going by RepUp’s food list.',
  },
  {
    q: 'Is paneer or chicken better for protein?',
    a: 'Per calorie, chicken breast: about 18.8 g of protein per 100 kcal against 6.9 g for regular paneer. Low-fat paneer narrows the gap at about 12.2 g per 100 kcal.',
  },
  {
    q: 'How much protein is in soya chunks?',
    a: 'About 52 g per 100 g dry. A 25 g handful (weighed dry) has about 13 g of protein and 86 kcal.',
  },
  {
    q: 'Is dal a good source of protein?',
    a: 'A useful one, not a dense one. A katori of plain cooked dal has about 8.7 g of protein and 135 kcal, which is 6.4 g per 100 kcal, with most of the rest coming from carbs.',
  },
  {
    q: 'Does cooking change protein per 100 calories?',
    a: 'Not much on its own: raw and cooked chicken breast both work out to about 18.8 g per 100 kcal, because cooking mostly removes water. Adding oil or cream does lower it.',
  },
];

/** [food, protein per 100 kcal, serving, serving kcal, serving protein] */
const RANKED: [string, string, string, string, string][] = [
  ['Egg white (boiled)', '21.0 g', '1 egg white (33 g)', '17 kcal', '3.6 g'],
  ['Whey protein', '20.1 g', '1 scoop (30 g)', '117 kcal', '23.4 g'],
  ['Chicken breast (cooked)', '18.8 g', '100 g', '165 kcal', '31 g'],
  ['Soya chunks (dry)', '15.1 g', '1 handful (25 g)', '86 kcal', '13 g'],
  ['Chicken tikka', '14.8 g', '1 piece (30 g)', '49 kcal', '7.2 g'],
  ['Tandoori chicken', '13.0 g', '1 piece (100 g)', '193 kcal', '25 g'],
  ['Paneer (low fat)', '12.2 g', '100 g', '181 kcal', '22 g'],
  ['Tofu (firm)', '12.0 g', '100 g', '144 kcal', '17.3 g'],
  ['Milk, skimmed', '9.7 g', '1 glass (250 ml)', '88 kcal', '8.5 g'],
  ['Chicken curry', '8.7 g', '1 katori (150 g)', '224 kcal', '19.5 g'],
  ['Egg (boiled)', '8.1 g', '1 egg (50 g)', '78 kcal', '6.3 g'],
  ['Paneer', '6.9 g', '100 g', '265 kcal', '18.3 g'],
  ['Rajma (boiled)', '6.9 g', '1 katori (100 g)', '127 kcal', '8.7 g'],
  ['Moong sprouts', '6.8 g', '1 katori (100 g)', '103 kcal', '7 g'],
  ['Dal (plain, cooked)', '6.4 g', '1 katori (150 g)', '135 kcal', '8.7 g'],
  ['Chickpeas (boiled)', '5.4 g', '1 katori (100 g)', '164 kcal', '8.9 g'],
  ['Milk, toned', '5.3 g', '1 glass (250 ml)', '145 kcal', '7.8 g'],
  ['Curd / dahi', '5.2 g', '1 katori (150 g)', '90 kcal', '4.7 g'],
  ['Peanuts', '4.6 g', '1 handful (30 g)', '170 kcal', '7.7 g'],
  ['Roti (plain)', '3.3 g', '1 roti (40 g)', '106 kcal', '3.5 g'],
  ['Rice (white, cooked)', '2.1 g', '1 katori (150 g)', '195 kcal', '4.1 g'],
];

export default function Post() {
  return (
    <>
      <p>
        Per 100 calories, the Indian foods with the most protein are egg whites (about 21 g), whey (20 g), chicken breast (19 g) and dry
        soya chunks (15 g). Chicken tikka, tandoori chicken, low-fat paneer and tofu come next at 12 to 15 g. Dal, chana, curd and
        regular paneer give 5 to 7 g, and peanuts under 5 g.
      </p>
      <p>
        Every number below is worked out from RepUp’s own food list (IFCT and USDA values), so you can check the arithmetic yourself.
      </p>

      <h2 id="what-it-means">What “protein per 100 calories” means</h2>
      <p>
        Most protein charts give grams per 100 g of food. That’s useful at the shop, and misleading on a calorie target. Peanuts have
        25.8 g of protein per 100 g, more than raw chicken breast (22.5 g). But 100 g of peanuts is 567 kcal, and 100 g of raw chicken
        breast is 120.
      </p>
      <p>Protein per 100 kcal asks a better question: for every 100 calories I eat, how much protein do I get? The sum is simple.</p>
      <blockquote>protein per 100 g ÷ kcal per 100 g × 100</blockquote>
      <ul>
        <li>Soya chunks: 52 ÷ 345 × 100 = 15.1 g</li>
        <li>Peanuts: 25.8 ÷ 567 × 100 = 4.6 g</li>
        <li>Plain dal: 5.8 ÷ 90 × 100 = 6.4 g</li>
      </ul>
      <p>
        If you’re eating to a calorie number and trying to hit a protein number at the same time, this is the figure that tells you which
        foods make it easy and which make it hard.
      </p>

      <h2 id="ranked-list">High protein, low calorie Indian foods, ranked</h2>
      <DataTable
        head={['Food', 'Protein per 100 kcal', 'Normal serving', 'Calories', 'Protein']}
        highlight={1}
        minWidth={640}
        rows={RANKED}
        caption="Source: RepUp’s food list (IFCT / USDA values). Protein per 100 kcal = protein ÷ kcal × 100, per 100 g, rounded."
      />
      <p>
        A few things stand out. Lean meat, egg whites and soya sit far above everything else. Whole eggs, paneer and chicken curry
        drop because of their fat. Dal, chana and rajma bunch together in the middle: real protein, but it comes with a lot of carbs.
        Roti and rice are at the bottom, which is expected; they’re there for energy, not protein, even though three rotis still add
        10.5 g (3 × 3.5) over a day.
      </p>

      <h2 id="cost-of-25-g">What 25 g of protein costs in calories</h2>
      <p>
        Another way to read the same list: how many calories do you have to eat to get 25 g of protein from one food? The sum is 25 ×
        kcal per 100 g ÷ protein per 100 g. For paneer: 25 × 265 ÷ 18.3 = 362 kcal.
      </p>
      <DataTable
        head={['To get 25 g protein from…', 'You eat about', 'Calories']}
        highlight={2}
        rows={[
          ['Egg whites (boiled)', '229 g (about 7 whites)', '119 kcal'],
          ['Chicken breast (cooked)', '81 g', '133 kcal'],
          ['Soya chunks (dry)', '48 g dry', '166 kcal'],
          ['Paneer (low fat)', '114 g', '206 kcal'],
          ['Tofu (firm)', '145 g', '208 kcal'],
          ['Eggs, whole (boiled)', '198 g (about 4 eggs)', '308 kcal'],
          ['Paneer', '137 g', '362 kcal'],
          ['Dal (plain, cooked)', '431 g (almost 3 katoris)', '388 kcal'],
          ['Peanuts', '97 g', '549 kcal'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values). Grams = 25 ÷ protein per 100 g × 100."
      />
      <p>
        Nobody eats 431 g of dal for protein alone, and nobody should eat 97 g of peanuts for it either. The point is that protein from
        dal and nuts comes packed with a lot of other calories, which is fine as long as you count them.
      </p>

      <h2 id="paneer-vs-chicken">Paneer vs chicken</h2>
      <p>
        This one comes up in every gym. 100 g of regular paneer is 265 kcal with 18.3 g of protein. 100 g of cooked chicken breast is 165
        kcal with 31 g. Per 100 kcal, that’s 6.9 g against 18.8 g. Paneer is a good food; it’s just about 70% fat by calories (20.8 g
        × 9 = 187 of its 265 kcal).
      </p>
      <p>
        Low-fat paneer changes the picture: 181 kcal and 22 g of protein per 100 g, or 12.2 g per 100 kcal. Use it in the same bhurji or
        tikka and you get a lot more protein for the calories.
      </p>

      <h2 id="vegetarian">If you’re vegetarian</h2>
      <p>
        The top vegetarian options per calorie are soya chunks, low-fat paneer, tofu and skimmed milk. A handful of soya chunks (25 g,
        weighed dry) in a sabzi or pulao adds 13 g of protein for 86 kcal. Weigh soya dry; it soaks up water and the soaked weight
        means nothing on the label.
      </p>
      <p>
        Dal, rajma, chana and sprouts are still worth eating every day. They just won’t carry a high protein target alone at a sensible
        calorie number. Mixing helps: dal with curd on the side, soya in the sabzi, a glass of milk in the day. More ideas in the{' '}
        <A href="/high-protein-vegetarian-indian-diet">high-protein vegetarian Indian diet</A> guide.
      </p>

      <h2 id="protein-quality">Not every gram of protein is the same</h2>
      <p>
        Protein is made of amino acids, and some of them your body can’t make. Eggs, milk, curd, paneer, meat, fish and soya have all of
        them in good amounts. Most dals and grains are low in one or another, but they cover each other’s gaps, which is one reason dal
        with rice or roti works so well. If most of your protein comes from dal, eat it with grains and add dairy or soya where you can.
      </p>
      <p>
        And protein per 100 kcal isn’t the only thing that matters. It ignores fibre, cost, taste and the fact that you need some fat.
        Peanuts are a fine snack. They just aren’t a protein food.
      </p>

      <h2 id="track-protein-in-repup">How to track protein in RepUp</h2>
      <p>
        RepUp shows protein, carbs and fat for each day next to your calories, against a target you set: worked out from your age,
        sex, height, weight, activity and goal, or your own calories and protein / carbs / fat split. Log food by search, by barcode or from a photo of
        your plate, and the protein adds up on its own. The <A href="/protein-tracker-app">protein tracker</A> page shows how it looks.
        Not sure what your number should be? The <A href="/protein-calculator">protein calculator</A> works out a daily number from your body weight.
      </p>
      <Callout tone="note" title="The honest limit">
        Home dishes like chicken curry and dal change with the recipe: more oil means fewer grams of protein per 100 kcal. RepUp marks
        them as estimates (~). Raw basics like eggs, milk, soya chunks and chicken breast are close to lab values. For why raw and cooked
        weights give different numbers, read <A href="/blog/raw-vs-cooked-food-weight-calories">raw vs cooked weight</A>.
      </Callout>
    </>
  );
}
