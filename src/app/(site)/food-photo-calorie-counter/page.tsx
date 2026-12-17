import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /food-photo-calorie-counter: RepUp's food photo check. Only claims from
 * FOOD_FACTS (src/lib/site.ts); the test table is a real run (see the blog post).
 * Main keywords: food photo calorie counter, AI calorie counter, calorie counter
 * by photo, AI food scanner, snap a photo calories (India).
 */

const PATH = '/food-photo-calorie-counter';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Food Photo Calorie Counter: Snap Your Plate, Get Calories | RepUp',
  description:
    'Take a photo of your thali, dosa or biryani and RepUp lists each food with grams, calories and protein in about 5 seconds. Free, 10 photos a day, photo never saved.',
  keywords: [
    'food photo calorie counter',
    'AI calorie counter',
    'calorie counter by photo',
    'AI food scanner',
    'snap a photo calories',
    'photo calorie counter India',
    'AI calorie tracker app',
    'food recognition calorie app',
    'calories from picture of food',
    'Indian food photo calories',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is the food photo calorie counter free?',
    a: 'Yes. It’s part of RepUp’s free food mode with no ads. Each person can check 10 photos a day, which is plenty for three meals and snacks. Searching the built-in food list has no daily limit.',
  },
  {
    q: 'Is my food photo saved anywhere?',
    a: 'No. The photo is made smaller on your phone, which also removes its location and camera details, then sent once to be checked and thrown away. RepUp keeps only the foods you choose to add to your diary.',
  },
  {
    q: 'How accurate is it?',
    a: 'It is a good estimate, not a lab test. It names the foods well, and matches them to RepUp’s checked food list where it can. Grams are the weak spot: hidden oil, fillings and how deep a katori is are hard to see. Check the grams before you add, and use − / + to fix them.',
  },
  {
    q: 'Does it know Indian food?',
    a: 'Yes. In our test it found dosa, sambar, coconut chutney, chole, bhatura, naan and paneer butter masala, and matched each one to RepUp’s list of about 1,000 foods, which includes Indian dishes in katori and roti sizes.',
  },
  {
    q: 'What if it gets a food wrong?',
    a: 'Remove that row with ✕ and add the right food by search, or change its grams. You can also edit or remove any food later by tapping it in your diary, with Undo.',
  },
  {
    q: 'Does it work without internet?',
    a: 'No. The photo has to be checked online. Without a connection you can still search the built-in food list and log as usual.',
  },
];

const STEPS = [
  { title: 'Tap the camera', body: 'In Add food, tap the camera next to search. Take a photo of the plate, or pick one from your gallery.' },
  { title: 'Check what it found', body: 'Each food shows with grams and calories. Fix the grams with − / +, or remove a row that isn’t right.' },
  { title: 'Add all to the meal', body: 'One tap adds everything to breakfast, lunch, dinner or snacks. Your calories and protein left update.' },
];

export default function FoodPhotoCalorieCounterPage() {
  return (
    <LandingShell
      path={PATH}
      accent="orange"
      jsonLd={[
        appLd('Free calorie counter that reads a photo of your plate: each food with grams, calories, protein, carbs and fat, Indian food included.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Food photo calorie counter'),
        howToLd('How to count calories from a food photo with RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Food photo · free · Indian food"
        title={
          <>
            Take a photo of your plate. <Hl>Get the calories.</Hl>
          </>
        }
        intro="Dosa with sambar, a thali, a plate of biryani: RepUp looks at the photo, lists each food with its grams and calories, and adds it all to your diary in one tap."
        cta="Try it free"
        secondary={{ href: '#test', label: 'See a real test' }}
        bullets={['About 5 seconds', '10 photos a day', 'Photo never saved']}
        mock={<PhoneMock screen="food-photo" />}
      />

      <ShortAnswer label="How does a food photo calorie counter work?">
        You take a photo of your meal. AI spots each food and guesses its portion in grams, then RepUp matches every food to its own
        checked list (calories must add up from protein, carbs and fat) and shows the total. You check the grams, fix anything that’s
        off, and add it to the meal.
      </ShortAnswer>

      <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-8 px-4 pb-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">Three taps, start to finish</h2>
        <Steps steps={STEPS} />
      </section>

      <Section
        id="test"
        tone="white"
        kicker="A real test"
        title="Four plates, four results"
        intro="We ran four photos of Indian and everyday meals through the photo check. These are the numbers it gave, not made-up examples."
      >
        <DataTable
          head={['Plate', 'What it found', 'Total', 'Time']}
          highlight={2}
          rows={[
            ['Dosa plate', 'Dosa, sambar, coconut chutney', '362 kcal', '4.1 s'],
            ['Naan + paneer', '2 naan, paneer butter masala', '821 kcal', '5.2 s'],
            ['Oats bowl', 'Oats porridge, banana, maple syrup', '473 kcal', '5.6 s'],
            ['Chole bhature', '2 bhature, chole, onion salad, chillies, pickle', '854–1,004 kcal', '6.5 s'],
          ]}
          caption="The chole bhature photo, checked twice, gave totals about 15% apart: grams are an estimate. Full write-up on the blog."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          What it missed, and why, is in{' '}
          <A href="/blog/food-photo-calorie-counter-test">I photographed 4 Indian plates to test AI calorie counting</A>.
        </p>
      </Section>

      <Section title="Where it shines, and where to double-check" intro="Honest notes, so you know when to trust the number and when to adjust it.">
        <Cards
          items={[
            { tag: 'Good at', title: 'Mixed Indian plates', body: 'Several foods in one photo: dal, rice, roti and sabzi each get their own row.' },
            { tag: 'Good at', title: 'Eating out', body: 'Restaurant food you can’t weigh. A photo beats guessing a whole meal from memory.' },
            { tag: 'Good at', title: 'Busy days', body: 'One photo instead of searching five foods. Fix the grams later if you need to.' },
            { tag: 'Check', title: 'Hidden oil and fillings', body: 'Ghee on top or masala inside a dosa can’t be seen. Bump the grams or add oil by hand.' },
            { tag: 'Check', title: 'Bowl depth', body: 'A deep katori and a shallow one look alike from above. Check dal and sabzi grams.' },
            { tag: 'Check', title: 'Look-alike foods', body: 'Paneer vs tofu, curd vs raita. If a name is wrong, remove it and search the right one.' },
          ]}
        />
      </Section>

      <Split title="Then it’s in your diary like any food." mock={<PhoneMock screen="food" theme="light" />}>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[
            ['Matched to real data', 'Foods are matched to RepUp’s list (IFCT, USDA) where possible, not just an AI guess.'],
            ['Marked when estimated', 'A food that isn’t in the list yet shows “AI estimate”, so you know to check it.'],
            ['Edit any time', 'Tap a logged food to change the grams or remove it, with Undo.'],
            ['Protein and macros', 'Protein, carbs and fat for every row and the whole plate.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
      </Split>

      <section className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your photo stays yours</h2>
        <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            Before it leaves your phone, the photo is shrunk to a small size. That also strips the location and camera details a phone
            photo carries. It is checked once and never saved: not on RepUp’s servers, not in your account.
          </p>
          <p>
            Each person gets 10 photo checks a day. The limit is kept on RepUp’s server, so it’s the same on every phone and laptop you
            use. Read the full <A href="/privacy">privacy policy</A>.
          </p>
        </div>
        <Callout title="Other ways to log">
          Search about 1,000 foods in Hindi or English, or <A href="/barcode-calorie-scanner">scan a packet’s barcode</A>. No scale at
          home? See <A href="/track-calories-without-weighing">how to count calories without weighing</A>.
        </Callout>
      </section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Your next meal: one photo." body="Free. No ads. Food, gym and running in one app." cta="Try it free" />
    </LandingShell>
  );
}
