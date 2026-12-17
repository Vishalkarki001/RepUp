import type { TocItem } from '../article';
import { A, Callout, DataTable } from '../kit';
import type { Faq } from '../seo';

export const toc: TocItem[] = [
  { id: 'per-100g-vs-serving', label: 'Per 100 g vs per serving' },
  { id: 'kcal-vs-kj', label: 'Energy: kcal vs kJ' },
  { id: 'sugar', label: 'Total sugar vs added sugar' },
  { id: 'sodium', label: 'Sodium and salt' },
  { id: 'four-four-nine', label: 'The 4-4-9 check' },
  { id: 'log-in-repup', label: 'How to log a packet in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'Should I use the per 100 g or the per serving column on a food label?',
    a: 'Use per 100 g. It lets you compare two packets fairly and work out any amount you eat: grams eaten × calories per 100 g ÷ 100. The per serving column only helps if you ate exactly the maker’s serving.',
  },
  {
    q: 'How do I convert kJ to kcal on a food label?',
    a: 'Divide the kJ number by 4.184. For example, 1,900 kJ ÷ 4.184 is about 454 kcal. Calorie apps, RepUp included, use kcal.',
  },
  {
    q: 'What is the difference between total sugar and added sugar?',
    a: 'Total sugar is all the sugar in the food, including the natural sugar in milk or fruit. Added sugar is only the part the maker put in. Both are already counted inside total carbohydrates, so don’t add them on top.',
  },
  {
    q: 'How can I tell if a nutrition label is wrong?',
    a: 'Do the 4-4-9 check: protein × 4 + carbs × 4 + fat × 9 should come close to the calories. If it is off by more than about a fifth, the label has a typo or you are mixing the per serving and per 100 g columns.',
  },
  {
    q: 'What if RepUp can’t find my packet’s barcode?',
    a: 'Add it from the label once: type the per 100 g calories, protein, carbs and fat from the back of the pack. RepUp checks that the numbers add up, and after that the barcode scans for everyone.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        Read the <b>per 100 g</b> column first, then scale it to what you actually ate. The per serving column only works if your serving matches the
        maker’s, and it often doesn’t. After that, check three lines: energy in kcal (not kJ), sugar and sodium. Then do a quick 4-4-9 sum to make sure
        the numbers add up.
      </p>
      <p>
        Packaged food sold in India carries a nutrition panel on the back. It looks like a small table of numbers, and most people look at it for two
        seconds before putting the packet back. Here is what each line means, using biscuits and namkeen as the example, because that’s what most of us
        are eating with evening chai.
      </p>

      <h2 id="per-100g-vs-serving">Per 100 g vs per serving: which column to use</h2>
      <p>
        Most panels have a column for <b>per 100 g</b> (or per 100 ml for drinks). Many also have a second column for <b>per serving</b>. The maker
        decides what a serving is. It could be 4 biscuits, it could be 20 g of namkeen. Nobody checks whether that matches how people really eat it.
      </p>
      <p>Per 100 g is the useful one. It’s the same yardstick on every packet, so you can compare, and the maths for any amount is one line:</p>
      <blockquote>calories eaten = grams eaten × calories per 100 g ÷ 100</blockquote>
      <h3>Worked example: glucose biscuits</h3>
      <p>
        In RepUp’s food list a glucose biscuit is 454 kcal per 100 g, and one biscuit weighs about 6 g. So one biscuit is 6 × 454 ÷ 100 = 27.2, call it
        27 kcal.
      </p>
      <ul>
        <li>Say the packet lists a serving as 4 biscuits (24 g). That serving is 24 × 454 ÷ 100 = 109 kcal.</li>
        <li>Now say you dunk 10 biscuits in two cups of chai. That’s 60 g, so 60 × 454 ÷ 100 = 272 kcal from the biscuits alone.</li>
      </ul>
      <p>
        The serving line said 109. You ate 272. Neither number is wrong. The serving just wasn’t yours.
      </p>
      <h3>Same thing with namkeen</h3>
      <p>
        Namkeen or bhujia is 529 kcal per 100 g in the list. A small bowl (30 g) is 159 kcal. Finish half of a 200 g pack during a cricket match and you’ve
        eaten 100 g, which is 529 kcal. That’s more than two plain rotis with a katori of dal.
      </p>

      <DataTable
        head={['Food', 'kcal per 100 g', 'One piece or bowl', 'Protein / carbs / fat per 100 g', '4-4-9 sum']}
        highlight={1}
        minWidth={640}
        rows={[
          ['Glucose biscuit', '454', '1 biscuit (6 g) = 27 kcal', '7 / 76 / 13.5 g', '454'],
          ['Marie biscuit', '447', '1 biscuit (7 g) = 31 kcal', '7.5 / 75 / 13 g', '447'],
          ['Cream biscuit', '489', '1 biscuit (12 g) = 59 kcal', '5 / 70 / 21 g', '489'],
          ['Namkeen / bhujia', '529', '1 small bowl (30 g) = 159 kcal', '13 / 45 / 33 g', '529'],
          ['Instant noodles (dry)', '437', '1 pack (70 g) = 306 kcal', '9 / 61 / 17.5 g', '438'],
          ['Milk chocolate', '535', '1 small bar (13 g) = 70 kcal', '7.7 / 59.4 / 29.7 g', '536'],
        ]}
        caption="Source: RepUp’s food list (IFCT / USDA values). The last column is 4 × protein + 4 × carbs + 9 × fat, rounded. It lands within a calorie or two of the label figure."
      />

      <h2 id="kcal-vs-kj">Energy: kcal vs kJ</h2>
      <p>
        The energy line may show kcal, kJ, or both. They measure the same thing in different units. <b>1 kcal = 4.184 kJ</b>, so to get kcal, divide kJ by
        4.184.
      </p>
      <p>
        A glucose biscuit at 454 kcal per 100 g is 454 × 4.184 = about 1,900 kJ. If a packet only shows 1,900 kJ and you type 1,900 into a calorie app as
        kcal, you have logged four times what you ate. For a rough check in your head: divide kJ by 4, then take a little off.
      </p>
      <p>When a label or an app says “calories”, it means kcal. The small-c calorie from physics class never shows up on food.</p>

      <h2 id="sugar">Total sugar vs added sugar</h2>
      <p>
        <b>Total sugar</b> is every bit of sugar in the food. That includes lactose from milk and the natural sugar in fruit, plus whatever sugar the maker
        added. <b>Added sugar</b> is only the part that was put in during making. Many packets now show it as its own line, and when it’s there, that’s
        the number worth watching.
      </p>
      <p>
        Plain curd will show some sugar on the label even though nobody added any. That’s the milk. A flavoured yogurt will show more, and the gap is
        roughly the added part.
      </p>
      <p>
        Two things people get wrong. First, sugar is already inside the carbohydrate number, so don’t add it again. Second, sugar has the same 4 kcal per
        gram as any other carb. You can see it in chai: in RepUp’s list a cup with milk and sugar is 75 kcal and 11.1 g carbs, without sugar it’s 45 kcal
        and 3.6 g carbs. The 7.5 g of extra carbs is the sugar, and 7.5 × 4 = 30 kcal is exactly the difference.
      </p>

      <h2 id="sodium">Sodium and salt</h2>
      <p>
        Sodium is listed in milligrams. Salt is about 40% sodium, so salt ≈ sodium × 2.5. A label showing 400 mg sodium per serving means about 1 g of
        salt in that serving.
      </p>
      <p>
        Salty snacks like namkeen, chips and instant noodles are where this line matters. The trick from the biscuit example applies here too: a small
        serving makes the sodium look small. Compare packets per 100 g, and if you eat something every day, the lower one is the easier pick.
      </p>
      <p>
        RepUp adds sodium (and fibre, sugar, saturated fat and more) to your day’s total with a % Daily Value, but only for foods whose source measured it.
        A home-made sabzi in the list may not have a sodium number, so treat the day total as a floor, not the full picture.
      </p>

      <h2 id="four-four-nine">The 4-4-9 check: spot a wrong label in 20 seconds</h2>
      <p>
        Protein gives about 4 kcal per gram, carbohydrate 4, fat 9. So <b>protein × 4 + carbs × 4 + fat × 9</b> should land close to the calories printed
        on the label. Every row in the table above passes.
      </p>
      <p>Glucose biscuit, per 100 g: 7 × 4 + 76 × 4 + 13.5 × 9 = 28 + 304 + 121.5 = 453.5. The label figure is 454. Fine.</p>
      <p>
        Now an imaginary bad label: 150 kcal per 100 g with 10 g protein, 60 g carbs and 20 g fat. The sum is 40 + 240 + 180 = 460. The 150 is clearly
        wrong. Usually that means the calories were copied from the per serving column and the macros from the per 100 g column, or someone made a typo.
      </p>
      <p>
        Small gaps are normal. Fibre gives fewer calories than other carbs, and every number on a label is rounded. A gap of a few percent means nothing.
        If the sum is off by more than about a fifth, don’t trust that label until you’ve read it again.
      </p>
      <Callout title="Honest limit">
        The 4-4-9 check tells you the numbers agree with each other. It can’t tell you the packet really contains what the label says. A label is the
        maker’s figure, and that’s the best anyone outside a lab can do.
      </Callout>

      <h2 id="log-in-repup">How to log a packet in RepUp</h2>
      <p>
        In Add food, tap the barcode button. You can scan with the camera, pick a photo of the barcode, or type the numbers under it. RepUp looks the code
        up in its own list, then in Open Food Facts, then with a web search. When it finds the packet, you enter how much you ate in grams or servings,
        and the maths from this post happens for you.
      </p>
      <p>
        If nothing turns up, you’ll see <b>Add from label</b>. Turn the packet over and copy the <b>per 100 g</b> column: energy in kcal, protein, carbs
        and fat. Serving size, fibre, sugar, saturated fat and sodium are optional. There’s a per 100 ml switch for drinks. If your numbers fail the 4-4-9
        check, RepUp tells you what the calories should be, reminds you to use the per 100 g column, and won’t save until they add up. Once saved, that
        barcode scans for everyone who uses RepUp after you.
      </p>
      <p>
        More on how the scanner works on the <A href="/barcode-calorie-scanner">barcode calorie scanner</A> page. For food without a packet, the{' '}
        <A href="/calories">Indian food calorie chart</A> lists per 100 g and per serving values for dishes like roti, dal and rice. And if you’ve ever
        wondered why two apps disagree about the same food, wrong labels are one of the reasons in{' '}
        <A href="/blog/why-calorie-apps-show-different-numbers">why calorie apps show different numbers</A>.
      </p>
    </>
  );
}
