import type { TocItem } from '../article';
import { A, Callout, DataTable } from '../kit';
import type { Faq } from '../seo';

/**
 * A real test of RepUp's food photo check (December 2026, Claude Opus 5.5,
 * before launch). Every number below is what the check returned; nothing is rounded up or made up.
 */

export const toc: TocItem[] = [
  { id: 'short-answer', label: 'The short answer' },
  { id: 'how-i-tested', label: 'How I tested it' },
  { id: 'results', label: 'The four plates' },
  { id: 'dosa', label: 'The dosa that lost its masala' },
  { id: 'chole-bhature', label: 'Chole bhature, checked twice' },
  { id: 'naan-oats', label: 'Naan with paneer, and an oats bowl' },
  { id: 'better-estimate', label: 'Five ways to get a better estimate' },
  { id: 'log-it', label: 'How to log a plate in RepUp' },
];

export const faqs: Faq[] = [
  {
    q: 'How accurate is AI calorie counting from a photo?',
    a: 'Good at naming foods, weaker at grams. In our test it named every main food on four plates correctly, but the same chole bhature photo gave totals about 15% apart on two runs, and a hidden dosa filling was missed. Treat it as a quick estimate and check the grams.',
  },
  {
    q: 'Does a food photo calorie counter work for Indian food?',
    a: 'Yes. Dosa, sambar, coconut chutney, chole, bhatura, naan and paneer butter masala were all recognised and matched to RepUp’s Indian food list.',
  },
  {
    q: 'What does an AI photo check miss most often?',
    a: 'Things the camera can’t see: oil and ghee, fillings inside a dosa or paratha, and how deep a bowl is. Those change calories more than the food’s name does.',
  },
  {
    q: 'Is the photo saved?',
    a: 'Not in RepUp. The photo is shrunk on your phone (removing location and camera details), checked once and thrown away. Only the foods you add are kept.',
  },
];

export default function Post() {
  return (
    <>
      <p>
        An AI photo check is very good at telling you <b>what</b> is on your plate and noticeably less sure about <b>how much</b>. I ran
        four plates through RepUp’s food photo check before it went live: it named every main food correctly, took 4 to 7 seconds, and
        its biggest misses were things no camera can see, like the potato masala hidden inside a dosa.
      </p>

      <h2 id="short-answer">The short answer</h2>
      <p>
        Use a photo for speed, then spend five seconds on the grams. The food names were right on all four plates. The totals were in a
        sensible range, but one plate gave 854 kcal on one run and 1,004 kcal on another. That gap is the honest size of a photo
        estimate.
      </p>

      <h2 id="how-i-tested">How I tested it</h2>
      <p>
        I used four public photos of common meals: a dosa plate, chole bhature, butter naan with paneer butter masala, and a bowl of
        oats with banana. Each one went through the exact same path a RepUp user’s photo takes. The phone shrinks it, the AI lists
        each food with a portion in grams, and then RepUp tries to match every food to its own food list (Indian values from IFCT and
        the Indian Nutrient Databank, plus USDA). A food that isn’t in the list is kept as an “AI estimate”.
      </p>
      <p>
        I also sent one photo with no food in it. It came back in 1.4 seconds with “no food found”, which is what should happen.
      </p>

      <h2 id="results">The four plates</h2>
      <DataTable
        head={['Plate', 'Foods it found', 'Total', 'Time']}
        highlight={2}
        rows={[
          ['Dosa plate', 'Plain dosa 120 g, coconut chutney 50 g, sambar 80 g', '362 kcal', '4.1 s'],
          ['Chole bhature', 'Bhatura 200 g, chole 150 g, onion salad, fried chillies, pickle', '854 / 1,004 kcal', '6.1–6.5 s'],
          ['Naan + paneer', 'Naan 180 g (2 naans), paneer butter masala 130 g', '821 kcal', '5.2 s'],
          ['Oats bowl', 'Oats porridge 300 g, banana 110 g, maple syrup 60 g', '473 kcal', '5.6 s'],
        ]}
        caption="RepUp food photo check, test run, December 2026. Calories use RepUp’s food list values for the matched foods."
      />

      <h2 id="dosa">The dosa that lost its masala</h2>
      <p>
        The photo was of a masala dosa. The check logged a <b>plain dosa</b>. That’s not really the AI being careless: the potato
        filling sits inside the fold, and from above a masala dosa and a plain one look almost the same.
      </p>
      <p>
        It matters. In RepUp’s list, the plain dosa it logged (120 g) is 204 kcal. One masala dosa (200 g) is 370 kcal. So the
        biggest error on this plate came from the one thing the camera couldn’t see. The chutney and sambar were fine.
      </p>
      <blockquote>Lesson: if you know there’s a filling, stuffing or ghee the photo can’t show, fix that row before you add it.</blockquote>

      <h2 id="chole-bhature">Chole bhature, checked twice</h2>
      <p>
        This was the busiest plate: two bhature, a katori of chole, sliced onion, fried green chillies, pickle and a glass of water. On
        the first run it added up to 1,004 kcal. Two bhature (200 g) were 660 kcal of that, which is about right for something deep
        fried.
      </p>
      <p>The first run also showed two mistakes. We fixed the bigger one before launch:</p>
      <ul>
        <li>
          <b>The glass of water</b> was matched to coconut water and counted as 38 kcal. Plain water is now left out of photo results.
        </li>
        <li>
          <b>Fried green chillies</b> were matched to green chilli sauce. Only about 12 kcal, so we left it, but it shows that a match can be
          close without being exact.
        </li>
      </ul>
      <p>
        On a second run the same photo came to 854 kcal, mostly because the grams for the bhature and chole came out a little lower. A
        roughly 15% swing between two runs of one photo is the clearest sign of what a photo estimate is: a good starting point, not
        a weighing scale.
      </p>

      <h2 id="naan-oats">Naan with paneer, and an oats bowl</h2>
      <p>
        <b>Naan and paneer butter masala</b> came out at 821 kcal: two naans (180 g, 522 kcal) and a small katori of paneer butter masala
        (130 g, 299 kcal). The naan was matched to plain naan. If yours had butter brushed on top, RepUp’s butter naan is 320 kcal for
        one, against 261 for plain, so that’s worth switching.
      </p>
      <p>
        <b>The oats bowl</b> was 473 kcal, and it had the only food that wasn’t in RepUp’s list yet: maple syrup. It showed up with an
        “AI estimate” label (60 g, 156 kcal). The label is there so you know that number came from the AI alone, not from a checked
        source. 60 g is also about three tablespoons, which is generous: if you poured one, lower it.
      </p>

      <h2 id="better-estimate">Five ways to get a better estimate</h2>
      <ol>
        <li>
          <b>Shoot from a little above and to the side,</b> so the depth of bowls shows. A katori photographed straight down hides how
          full it is.
        </li>
        <li>
          <b>Keep the whole plate in the frame,</b> with a roti, spoon or glass for size. RepUp’s check uses common sizes (a roti, a
          katori, a glass) as clues.
        </li>
        <li>
          <b>Fix what the camera can’t see.</b> Stuffing, ghee on top, sugar in the chai. Change the grams or swap the food.
        </li>
        <li>
          <b>Look twice at drinks and sauces.</b> They’re easy to mix up from above.
        </li>
        <li>
          <b>For food you eat every day, search it once.</b> Your usual breakfast is faster with “same as yesterday” than with a photo.
        </li>
      </ol>
      <Callout title="What about home food?">
        Home-cooked dishes vary with how much oil goes in. RepUp lets you pick less, normal or extra oil for them. More in{' '}
        <A href="/blog/oil-ghee-hidden-calories">the tadka tax: how much oil and ghee really add</A>.
      </Callout>

      <h2 id="log-it">How to log a plate in RepUp</h2>
      <p>
        In food mode, tap <b>Add food</b>, then the camera next to the search box. Take the photo or pick one from your gallery. In about
        five seconds you’ll see each food with its grams and calories. Use − / + to adjust, ✕ to remove a row, then{' '}
        <b>Add all to Breakfast</b> (or whichever meal). You can still tap any food in your diary later to change it or remove it.
      </p>
      <p>
        Each person gets 10 photos a day, and the photo is never saved. For packets, the{' '}
        <A href="/barcode-calorie-scanner">barcode scanner</A> is more exact than a photo, because it reads the label values.
      </p>
    </>
  );
}
