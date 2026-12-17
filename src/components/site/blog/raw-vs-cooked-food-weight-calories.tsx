import type { TocItem } from '../article';
import { A, Callout, DataTable } from '../kit';
import type { Faq } from '../seo';

export const toc: TocItem[] = [
  { id: 'water', label: 'Why the number changes' },
  { id: 'numbers', label: 'Raw vs cooked: the numbers' },
  { id: 'examples', label: 'Rice, dal, poha and chicken' },
  { id: 'which-to-log', label: 'Weigh raw or cooked?' },
  { id: 'log-in-repup', label: 'How to log this in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'How many calories are in 100 g of cooked rice?',
    a: 'About 130 kcal, with 2.7 g protein and 28.2 g carbs. The same 100 g of raw rice is about 360 kcal, because cooked rice is mostly water it soaked up.',
  },
  {
    q: 'Should I weigh food raw or cooked?',
    a: 'Either works if you match it: raw weight with a raw entry, cooked weight with a cooked entry. Raw is steadier when you cook for yourself; cooked is easier when someone else cooks for the whole family.',
  },
  {
    q: 'Does chicken have more protein after cooking?',
    a: 'Per 100 g, yes: 31 g cooked against 22.5 g raw, because the meat loses water. The piece itself has the same protein. 100 g of raw breast cooks down to about 73 g, and that 73 g still holds about 22.5 g of protein.',
  },
  {
    q: 'How many calories are in raw dal vs cooked dal?',
    a: 'Raw toor dal is 343 kcal per 100 g and raw moong dal 348. Cooked, plain dal is about 90 kcal per 100 g and cooked moong dal about 105, because the water you cook it in becomes part of the weight.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        100 g of raw rice is about <b>360 kcal</b>. 100 g of cooked rice is about <b>130 kcal</b>. It’s the same rice; the cooked grains are holding water,
        and water has no calories. So the rule is simple: weigh raw and log a raw entry, or weigh cooked and log a cooked entry. Mix the two and you can be
        off by hundreds of calories in one meal.
      </p>
      <p>
        This trips up nearly everyone who starts weighing food. You put cooked rice on the scale, search “rice”, tap the first result, and if that result
        is raw rice your lunch just got almost three times bigger on paper.
      </p>

      <h2 id="water">Why the number changes: water in, water out</h2>
      <p>Cooking doesn’t create or destroy calories. Adding oil or ghee does, but plain boiling doesn’t. What cooking changes is the weight.</p>
      <ul>
        <li>
          <b>Rice, dal, poha, rajma, oats:</b> they take water in. The weight goes up, the calories stay where they were, so calories <i>per 100 g</i> go
          down.
        </li>
        <li>
          <b>Chicken, mutton, fish:</b> they lose water in the pan or the tandoor. The weight goes down, so calories and protein <i>per 100 g</i> go up.
        </li>
      </ul>
      <p>The food on your plate hasn’t changed. Only the thing you’re dividing by has.</p>

      <h2 id="numbers">Raw vs cooked: the numbers</h2>
      <DataTable
        head={['Food', 'Raw or dry, per 100 g', 'Cooked, per 100 g', 'Cooked entry used']}
        highlight={2}
        minWidth={620}
        rows={[
          ['Rice', '360 kcal, 7 g protein', '130 kcal, 2.7 g protein', 'Rice (white, cooked)'],
          ['Toor dal', '343 kcal, 21.7 g protein', '90 kcal, 5.8 g protein', 'Dal (plain, cooked)'],
          ['Moong dal', '348 kcal, 24.5 g protein', '105 kcal, 6.5 g protein', 'Moong dal (cooked)'],
          ['Masoor dal', '352 kcal, 24.6 g protein', '111 kcal, 7 g protein', 'Masoor dal (cooked)'],
          ['Rajma', '333 kcal, 24 g protein', '127 kcal, 8.7 g protein', 'Kidney beans (boiled)'],
          ['Poha', '346 kcal, 6.6 g protein', '170 kcal, 3.4 g protein', 'Poha (the dish)'],
          ['Chicken breast', '120 kcal, 22.5 g protein', '165 kcal, 31 g protein', 'Chicken breast (cooked)'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values). Cooked dal and poha are home-style dishes with a little oil, so they aren’t pure “raw plus water”."
      />

      <h2 id="examples">Rice, dal, poha and chicken, one by one</h2>
      <h3>Rice: 360 vs 130</h3>
      <p>
        By these numbers, 100 g of raw rice (360 kcal) turns into about 277 g of cooked rice: 360 ÷ 130 × 100 = 277. The exact figure depends on how
        much water you use and how long it cooks, but nearly three times the weight is about right.
      </p>
      <p>
        Here’s what the mix-up costs. A katori of cooked rice (150 g) is 195 kcal. Log those same 150 g as raw rice and the app shows 540 kcal. That’s 345
        kcal of rice you never ate, which is more than a second katori. Do it at lunch and dinner and your diary says you overate by nearly 700 kcal when
        you didn’t.
      </p>
      <h3>Dal: 343–352 raw, 90–111 cooked</h3>
      <p>
        Dry dal is dense: toor 343, moong 348, masoor 352 per 100 g. Cooked, it drops to 90 for plain dal, 105 for moong and 111 for masoor. Moong goes
        from 348 to 105, so 100 g of dry moong makes roughly 330 g of cooked dal (348 ÷ 105 × 100 = 331).
      </p>
      <p>
        Dal is also where cooked numbers wobble the most. A thin hostel mess dal and a thick home dal can differ a lot in water, and the cooked
        entries in the list are home-style dishes with a little fat. If your dal is thin and watery, a katori of it is likely a bit under the listed value.
        If it’s thick, a bit over.
      </p>
      <h3>Poha: 346 dry, 170 cooked</h3>
      <p>
        Dry poha flakes are 346 kcal per 100 g, about the same as raw rice, which makes sense since poha is flattened rice. The cooked “Poha” entry is the
        breakfast dish at 170 per 100 g, and it includes the oil from the tadka: 5 g fat per 100 g against 1.2 g in the dry flakes.
      </p>
      <p>
        So a katori of dry flakes (60 g) is 208 kcal before anything else goes in, and a plate of cooked poha (180 g) is 306 kcal with the oil. If you
        make it yourself and weigh the dry flakes, log “Poha (dry)” and add the oil separately (1 tsp of cooking oil is 44 kcal).
      </p>
      <h3>Chicken breast: 120 raw, 165 cooked</h3>
      <p>
        Chicken goes the other way. Raw breast is 120 kcal and 22.5 g protein per 100 g; cooked, 165 kcal and 31 g protein. The meat loses water, so 100 g
        raw ends up around 73 g cooked (120 ÷ 165 × 100 = 72.7). Check the protein: 73 g cooked × 31 ÷ 100 = 22.6 g. Same chicken, same protein.
      </p>
      <p>
        The common mistake here is the opposite one. You weigh 150 g of grilled breast after cooking and log it as raw. The app says 180 kcal and about 34 g
        protein (150 × 1.2 and 150 × 0.225). The real figure is about 248 kcal and 46.5 g protein (150 × 1.65 and 150 × 0.31). You ate about 13 g more protein
        than you think, which matters if you’re trying to hit a protein target.
      </p>

      <h2 id="which-to-log">Raw or cooked: which should you weigh?</h2>
      <p>Either. The one rule is to match the weight to the entry. After that, pick what fits your kitchen.</p>
      <h3>Weigh raw if you cook for yourself</h3>
      <p>
        Raw weight doesn’t depend on how much water went in, so it’s the steadier number. If you meal-prep chicken and rice for the week, weigh them raw,
        log the raw entries, and split the total across the boxes.
      </p>
      <h3>Weigh cooked if someone else cooks</h3>
      <p>
        At home with family, nobody is weighing raw dal for one person. Weigh your plate and log the cooked entry. The cooked values already assume a normal
        home recipe.
      </p>
      <h3>The whole-pot method</h3>
      <p>For a pot of rice shared at home, here’s a way to get your exact share:</p>
      <ol>
        <li>Weigh the raw rice before cooking. Say 200 g: that’s 200 × 360 ÷ 100 = 720 kcal.</li>
        <li>After cooking, weigh the pot and take away the weight of the empty pot. Say the rice is 550 g.</li>
        <li>Weigh your serving. Say 180 g. Your share is 720 × 180 ÷ 550 = 236 kcal.</li>
      </ol>
      <p>
        For comparison, 180 g logged straight as cooked rice is 180 × 1.3 = 234 kcal. Two kcal apart. When both methods agree like that, you know you’re
        logging consistently.
      </p>
      <Callout title="No scale at home?" tone="note">
        You don’t need one for most Indian food. Rotis by the piece, rice and dal by the katori, eggs by the egg. Read{' '}
        <A href="/track-calories-without-weighing">how to count calories without weighing</A> for servings that work with what’s already in your kitchen.
      </Callout>

      <h2 id="log-in-repup">How to log this in RepUp</h2>
      <p>RepUp’s food list puts the state of the food in the name, so you can tell them apart before you tap:</p>
      <ul>
        <li>
          <b>Rice (raw)</b> and <b>Rice (white, cooked)</b>
        </li>
        <li>
          <b>Toor dal (raw)</b>, <b>Moong dal (raw)</b> and <b>Dal (plain, cooked)</b>, <b>Moong dal (cooked)</b>
        </li>
        <li>
          <b>Poha (dry)</b> and <b>Poha</b> (the cooked dish)
        </li>
        <li>
          <b>Chicken breast (raw)</b> and <b>Chicken breast (cooked)</b>
        </li>
      </ul>
      <p>
        Raw rice, flours and dry dals are grouped under “Flour, rice and dal (raw)” in the <A href="/calories">Indian food calorie chart</A>. Cooked
        entries come with katori, plate or piece servings, and every entry also takes grams. For dishes like poha or dal tadka you can set the oil or ghee
        to less, normal or extra.
      </p>
      <p>
        One honest limit: cooked home dishes are estimates, and RepUp marks them with a ~ so you know. Your dal won’t have exactly the same water as the
        list’s dal. That’s fine. Logging the same way every day matters more than the last few calories. If protein is what you’re counting, the{' '}
        <A href="/protein-tracker-app">protein tracker</A> uses these same entries. And for why the same food can show different numbers in different
        apps, read <A href="/blog/why-calorie-apps-show-different-numbers">why calorie apps disagree</A>.
      </p>
    </>
  );
}
