import type { TocItem } from '../article';
import { A, Callout, DataTable } from '../kit';
import type { Faq } from '../seo';

export const toc: TocItem[] = [
  { id: 'side-by-side', label: 'Roti vs rice, side by side' },
  { id: 'per-100g', label: 'Why per 100 g misleads' },
  { id: 'fills-you-up', label: 'Which fills you up more?' },
  { id: 'other-options', label: 'Brown rice, jeera rice, paratha, bajra roti' },
  { id: 'verdict', label: 'Verdict for weight loss' },
  { id: 'log-in-repup', label: 'How to log it in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'How many calories are in 1 roti?',
    a: 'One plain roti of about 40 g has 106 kcal, with 3.5 g protein, 20.4 g carbs and 1 g fat. A small roti (30 g) is about 79 kcal and a big one (55 g) about 145 kcal.',
  },
  {
    q: 'How many calories are in 1 katori of cooked rice?',
    a: 'One katori (150 g) of cooked white rice has about 195 kcal, with 4.1 g protein, 42.3 g carbs and 0.5 g fat. A 250 g plate is about 325 kcal.',
  },
  {
    q: 'Is roti or rice better for weight loss?',
    a: 'Neither on its own. Two plain rotis (212 kcal) and one katori of rice (195 kcal) are almost level. What decides it is how much you eat and what goes with it, like ghee, oil or a second helping.',
  },
  {
    q: 'Does brown rice have fewer calories than white rice?',
    a: 'Only a little. A katori of cooked brown rice is about 185 kcal against 195 for white rice, a 10 kcal gap with the same 4.1 g protein.',
  },
  {
    q: 'Is bajra or jowar roti lower in calories than wheat roti?',
    a: 'Not per gram. Bajra roti is 256 kcal per 100 g and jowar roti 248, close to wheat roti at 264. A single bajra or jowar roti is usually heavier, so one piece often has more calories than one wheat roti.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        One plain roti (40 g) has <b>106 kcal</b>. One katori of cooked white rice (150 g) has <b>195 kcal</b>. So two rotis (212 kcal) and one katori of
        rice come out almost level. Neither is better for weight loss by itself: the portion, and what you put on it, decides it.
      </p>
      <p>
        This is the most common food question in any Indian house trying to lose weight. Usually it ends with someone giving up rice. Here are the actual
        numbers from RepUp’s food list, so you can make the call yourself.
      </p>

      <h2 id="side-by-side">Roti vs rice, side by side</h2>
      <p>Compare what you’d actually put on the plate, not 100 g of each. That means rotis by the piece and rice by the katori.</p>
      <DataTable
        head={['Serving', 'Weight', 'kcal', 'Protein', 'Carbs', 'Fat']}
        highlight={2}
        rows={[
          ['1 plain roti', '40 g', '106', '3.5 g', '20.4 g', '1.0 g'],
          ['2 plain rotis', '80 g', '212', '7.0 g', '40.8 g', '2.0 g'],
          ['3 plain rotis', '120 g', '318', '10.5 g', '61.2 g', '3.0 g'],
          ['1 katori cooked white rice', '150 g', '195', '4.1 g', '42.3 g', '0.5 g'],
          ['1 plate cooked white rice', '250 g', '325', '6.8 g', '70.5 g', '0.8 g'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values). 2 and 3 rotis are 1 roti multiplied; the plate is 2.5 × the per 100 g values (130 kcal, 2.7 g protein, 28.2 g carbs, 0.3 g fat)."
      />
      <p>A few things jump out.</p>
      <ul>
        <li>
          <b>Calories:</b> two rotis and one katori of rice are 17 kcal apart. That’s less than a teaspoon of ghee (45 kcal).
        </li>
        <li>
          <b>Protein:</b> roti wins, but not by much. Two rotis give 7 g, a katori of rice 4.1 g. Per 100 kcal, roti has about 3.3 g of protein and rice
          about 2.1 g (3.5 ÷ 106 and 4.1 ÷ 195). Either way, the dal, paneer, egg or chicken next to it matters far more for protein.
        </li>
        <li>
          <b>Fat:</b> both are close to zero when plain. Rice has almost none. The fat in a roti meal comes from the ghee or butter on top.
        </li>
      </ul>

      <h2 id="per-100g">Why the per 100 g numbers mislead</h2>
      <p>
        Look up “per 100 g” and you get roti at 264 kcal and cooked rice at 130 kcal. It looks like roti has twice the calories, which surprises
        anyone who gave up rice to lose weight. It also isn’t a fair comparison.
      </p>
      <p>
        The catch is water. Rice soaks up a lot of water while it cooks, and the water stays in the grain. Raw rice is 360 kcal per 100 g in the same
        list; cooked, the same grains are 130 because most of the weight is now water. A roti is cooked on a hot tawa and loses moisture, so it stays
        dense.
      </p>
      <p>So 100 g is a very different amount of food on each side:</p>
      <ul>
        <li>100 g of cooked rice is two-thirds of a katori (100 ÷ 150).</li>
        <li>100 g of roti is two and a half rotis (100 ÷ 40).</li>
      </ul>
      <p>
        Nobody eats “100 g of roti”. People eat 2 rotis or 3. Compare servings and the gap closes. If the water part interests you, the same thing happens
        with dal, poha and chicken: see <A href="/blog/raw-vs-cooked-food-weight-calories">raw vs cooked weight</A>.
      </p>

      <h2 id="fills-you-up">Which fills you up more?</h2>
      <p>
        This one depends on the person, and I don’t have a lab test to quote. What the numbers do show: for the same calories, roti brings a bit more
        protein, and two rotis weigh 80 g against 150 g for a katori of rice. Some people feel fuller with the heavier plate of rice. Others feel fuller
        after rotis.
      </p>
      <p>
        What’s easier to see is how each one gets eaten. Rotis come in units. You know you had three. Rice comes in a heap, and a heap is easy to add to
        without noticing, especially with rajma or kadhi on top. If you over-eat one of them, it’s usually the one without a count.
      </p>
      <p>The simple test: eat your normal lunch with one, and your normal lunch with the other on another day. Notice when you get hungry again.</p>

      <h2 id="other-options">Brown rice, jeera rice, paratha, bajra roti and the rest</h2>
      <DataTable
        head={['Food', 'One serving', 'kcal per serving', 'kcal per 100 g']}
        highlight={2}
        rows={[
          ['Roti / chapati (plain)', '1 roti, 40 g', '106', '264'],
          ['Roti with ghee', '1 roti, 44 g', '142', '322'],
          ['Tandoori roti', '1 roti, 60 g', '156', '260'],
          ['Bajra roti', '1 roti, 50 g', '128', '256'],
          ['Jowar roti', '1 roti, 50 g', '124', '248'],
          ['Missi roti', '1 roti, 60 g', '169', '282'],
          ['Makki ki roti', '1 roti, 60 g', '167', '278'],
          ['Paratha (plain)', '1 paratha, 80 g', '260', '325'],
          ['Naan (plain)', '1 naan, 90 g', '261', '290'],
          ['Rice (white, cooked)', '1 katori, 150 g', '195', '130'],
          ['Brown rice (cooked)', '1 katori, 150 g', '185', '123'],
          ['Curd rice', '1 katori, 150 g', '180', '120'],
          ['Jeera rice', '1 katori, 150 g', '225', '150'],
          ['Lemon rice', '1 katori, 150 g', '248', '165'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values). Home-style recipes vary with how much oil or ghee goes in."
      />
      <h3>Brown rice</h3>
      <p>
        185 kcal a katori against 195 for white, and the same 4.1 g of protein. That’s 10 kcal. Pick brown rice if you like it, but don’t expect it to
        change your weight much on its own.
      </p>
      <h3>Jeera rice and lemon rice</h3>
      <p>
        Jeera rice is 225 a katori and lemon rice 248, against 195 for plain. The rice is the same. The difference is the tadka: jeera rice has 5.1 g of
        fat a katori, plain rice 0.5 g.
      </p>
      <h3>Roti with ghee, and paratha</h3>
      <p>
        A roti with ghee is 142 kcal, 36 more than a plain one, from about 4 g of ghee. Four rotis with ghee is 568 kcal (4 × 142); four plain rotis is
        424. A plain paratha (80 g, 260 kcal) is roughly two and a half plain rotis’ worth of calories (260 ÷ 106 = 2.45). Fat is where a roti meal
        grows, more than the wheat. There’s more on that in <A href="/blog/oil-ghee-hidden-calories">the tadka tax</A>.
      </p>
      <h3>Tandoori, bajra and jowar roti</h3>
      <p>
        Per 100 g they sit right next to wheat roti: tandoori 260, bajra 256, jowar 248, roti 264. They aren’t lighter per gram. They are usually bigger
        pieces, so one bajra roti (128 kcal) or one tandoori roti (156) has more than one home phulka (106). Eat them because you like them, and count them
        as the size they are.
      </p>

      <h2 id="verdict">Verdict: roti or rice for weight loss?</h2>
      <p>Both fit. Pick the one you enjoy and can keep eating for months. Then watch three things.</p>
      <ol>
        <li>
          <b>The portion.</b> Two plain rotis or one katori of rice, filled but not piled, are about the same. Three rotis or a 250 g plate of rice (325
          kcal) is a bigger meal either way.
        </li>
        <li>
          <b>What goes on it.</b> Ghee on each roti, a paratha instead of a roti, jeera or fried rice instead of plain: that’s where the extra calories are.
        </li>
        <li>
          <b>The second helping.</b> It counts the same as the first.
        </li>
      </ol>
      <p>Here’s how close two normal lunches are:</p>
      <ul>
        <li>2 plain rotis + 1 katori dal tadka + 1 katori mixed veg sabzi = 212 + 188 + 137 = 537 kcal</li>
        <li>1 katori rice + 1 katori dal tadka + 1 katori mixed veg sabzi = 195 + 188 + 137 = 520 kcal</li>
      </ul>
      <p>
        17 kcal apart. Your calorie target for a day is in the thousands, so 17 kcal won’t decide anything. Cutting out rice entirely and then
        eating more rotis to feel full can end up as more food, not less.
      </p>
      <Callout title="Honest limit" tone="note">
        These are standard values. Your roti might be 30 g or 55 g (about 79 or 145 kcal), and your mother’s katori might hold more than 150 g of rice.
        Home food in RepUp is marked as an estimate for exactly this reason.
      </Callout>

      <h2 id="log-in-repup">How to log it in RepUp</h2>
      <p>
        Search “roti” or “chawal” in Add food (Hindi and Hinglish names work). Roti comes in three sizes: small roti (30 g), roti (40 g) and big roti (55
        g). Rice comes by the katori, plate or cup, or in grams if you weigh it. Log what was on your plate and the day’s total updates against your
        target.
      </p>
      <p>
        If you’re trying to lose weight, RepUp can work out a target that aims for about ½ kg a week, or you can type your own. The{' '}
        <A href="/calorie-counter-for-weight-loss">calorie counter for weight loss</A> page shows how. For full nutrition details, see{' '}
        <A href="/calories/roti-chapati-plain">calories in a roti</A> and <A href="/calories/rice-white-cooked">calories in cooked rice</A>.
      </p>
    </>
  );
}
