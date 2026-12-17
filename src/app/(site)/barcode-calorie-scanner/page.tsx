import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /barcode-calorie-scanner: RepUp's barcode scan for packaged food. Only claims
 * from FOOD_FACTS (src/lib/site.ts) and the barcode code (src/components/food,
 * src/lib/food/off.ts, server.ts). Numbers in the tables come from RepUp's own
 * food list. Main keywords: barcode calorie scanner, food barcode scanner app
 * India, scan packaged food calories, nutrition label scanner.
 */

const PATH = '/barcode-calorie-scanner';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Barcode Calorie Scanner for Packaged Food in India | RepUp',
  description:
    'Scan the barcode on any packet to log its calories, protein, carbs and fat. Camera, photo or typed numbers. Unknown packs get added once and scan for everyone.',
  keywords: [
    'barcode calorie scanner',
    'food barcode scanner app India',
    'scan packaged food calories',
    'nutrition label scanner',
    'scan barcode to count calories',
    'packaged food calorie checker',
    'calories in packaged food India',
    'free barcode nutrition scanner',
    'barcode scanner for biscuits and snacks calories',
    'packet ki calorie kaise check kare',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is the barcode scanner free?',
    a: 'Yes. Barcode scanning is part of RepUp’s free food mode, with no ads and no paid tier. You need a free account and an internet connection for the lookup.',
  },
  {
    q: 'What if the camera won’t read the barcode?',
    a: 'Take a photo of the barcode instead, or type the numbers printed under it. Hold the phone about 15–20 cm away in good light, with the barcode filling the box.',
  },
  {
    q: 'What happens if my packet isn’t found?',
    a: 'RepUp opens a short form with the barcode already filled in. Copy the per 100 g numbers from the nutrition table on the pack, and the food is saved for everyone, so the next person who scans it gets it straight away.',
  },
  {
    q: 'Does it read the nutrition label with the camera?',
    a: 'No. It reads the barcode, not the printed table. If a pack is unknown, you type the label numbers once by hand, and RepUp checks they add up before saving.',
  },
  {
    q: 'Does it work for QR codes or loose food?',
    a: 'It reads product barcodes (EAN-13, EAN-8, UPC-A and GTIN-14), not QR codes. Loose food like mithai from a sweet shop or home food has no barcode: search it by name or take a photo of the plate.',
  },
  {
    q: 'Can I log half a packet?',
    a: 'Yes. After a scan you pick one serving (if the pack gives a serving size), the whole pack, or type the grams you actually ate. Calories, protein, carbs and fat follow the amount.',
  },
];

const LOOKUP = [
  { title: 'RepUp’s own list', body: 'Packs other RepUp users already scanned or added come back first, usually in a second.' },
  { title: 'Open Food Facts', body: 'A free, open database of packaged food from around the world. Found packs are saved to RepUp’s list too.' },
  { title: 'A web search', body: 'Still nothing? RepUp searches shop and brand pages for that barcode’s nutrition table. Only the barcode number is sent.' },
  { title: 'Add from the label', body: 'Not online anywhere? Type the label once. Saved for everyone, so the pack scans from then on.' },
];

const STEPS = [
  { title: 'Tap the barcode icon', body: 'In Add food, tap the barcode button next to search. Allow the camera the first time.' },
  { title: 'Point at the barcode', body: 'Fill the box with the lines, hold still. No luck? Take a photo of the barcode or type its numbers.' },
  { title: 'Pick how much you ate', body: 'One serving, the whole pack, or grams. Add it to breakfast, lunch, dinner or snacks.' },
];

export default function BarcodeCalorieScannerPage() {
  return (
    <LandingShell
      path={PATH}
      accent="blue"
      jsonLd={[
        appLd('Free calorie counter with a barcode scanner for packaged food: scan a packet to log its calories, protein, carbs and fat, Indian food included.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Barcode calorie scanner'),
        howToLd('How to scan a food barcode for calories with RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Barcode scanner · packaged food · free"
        title={
          <>
            Scan the packet. <Hl>Log the calories.</Hl>
          </>
        }
        intro="Biscuits, oats, namkeen, a protein bar from the gym counter. Point the camera at the barcode and RepUp shows calories, protein, carbs and fat, then logs one serving, the whole pack or the exact grams."
        cta="Scan your first packet"
        secondary={{ href: '#lookup', label: 'Where the numbers come from' }}
        bullets={['Camera, photo or typed numbers', 'Unknown packs added once, for everyone', 'Free, no ads']}
        mock={<PhoneMock screen="barcode" />}
      />

      <ShortAnswer label="How does a barcode calorie scanner work?">
        The barcode on a packet is a product number, not the nutrition itself. RepUp reads that number, looks it up in its own food list,
        then Open Food Facts, then the web, and shows the pack’s calories, protein, carbs and fat per 100 g. You pick how much you ate and
        it goes into your food diary.
      </ShortAnswer>

      <Section
        id="lookup"
        tone="dark"
        kicker="After you scan"
        title="Four places RepUp looks for your packet"
        intro="Most packs are found in the first two. The later steps are for the newer or local brands you see in a kirana shop."
      >
        <Steps steps={LOOKUP} cols={4} />
      </Section>

      <Split
        reverse
        kicker="Three ways in"
        title="Camera being difficult? There’s a plan B and a plan C."
        mock={<PhoneMock screen="barcode" theme="light" />}
      >
        <Prose>
          <p>
            <b>Live camera.</b> The default. Keep the barcode inside the box, about a hand’s length away. On phones that allow it, there is a
            torch button for a dim kitchen.
          </p>
          <p>
            <b>Photo of the barcode.</b> Crinkled chips packets and curved bottles are hard to scan live. Take a sharp photo with the barcode
            filling most of the frame, and RepUp reads it from the picture.
          </p>
          <p>
            <b>Type the numbers.</b> The digits under the lines work just as well. The last digit is a check digit, so if a typo slips in, RepUp
            tells you the number doesn’t look right.
          </p>
        </Prose>
      </Split>

      <Section
        title="Per 100 g or per serving: which number did you eat?"
        intro="Indian labels give per 100 g, and many also give per serving. The serving is often smaller than what people actually eat from the pack."
      >
        <DataTable
          head={['Food', 'Per 100 g', 'One serving', 'What you might really eat']}
          highlight={3}
          rows={[
            ['Oats (dry)', '379 kcal', '½ cup, 40 g: 152 kcal', '60 g in a big bowl: 227 kcal'],
            ['Cream biscuit', '489 kcal', '1 biscuit, 12 g: 59 kcal', '4 biscuits, 48 g: 235 kcal'],
            ['Namkeen / bhujia', '529 kcal', 'Small bowl, 30 g: 159 kcal', 'Half a 150 g pack, 75 g: 397 kcal'],
            ['Peanut butter', '588 kcal', '1 tbsp, 16 g: 94 kcal', '2 heaped tbsp, 32 g: 188 kcal'],
          ]}
          caption="Per 100 g and serving values from RepUp’s food list. Last column = per 100 g × grams eaten, e.g. 379 × 0.6 = 227 and 529 × 0.75 = 397 (rounded)."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          RepUp stores every pack per 100 g and works out your amount from the grams, so the serving size on the label never trips you up. More
          on this in <A href="/blog/how-to-read-nutrition-label-india">how to read a nutrition label on an Indian packet</A>.
        </p>
      </Section>

      <Section tone="white" width="narrow" kicker="Unknown pack" title="Adding a packet from its label, once">
        <Prose>
          <p>
            New brands and regional snacks are often missing from every database. When a scan comes back empty, RepUp opens a short form with
            the barcode already filled in. You copy the nutrition table: energy, protein, carbs and fat per 100 g (or per 100 ml for a drink),
            and the serving size if you like. Fibre, sugar, saturated fat and sodium are optional.
          </p>
          <p>
            Tap save and it is shared with everyone on RepUp, marked “User added”. The next person in Pune or Patna who scans that pack gets it
            in a second.
          </p>
        </Prose>
        <div className="mt-8">
          <Callout title="The 4 / 4 / 9 check catches wrong labels">
            Protein and carbs give 4 kcal per gram, fat gives 9. So a label that says 450 kcal with 10 g protein, 60 g carbs and 5 g fat
            doesn’t add up: 10 × 4 + 60 × 4 + 5 × 9 = 325 kcal. RepUp won’t save it and asks you to check, usually because someone mixed the per
            serving and per 100 g columns. The same check runs on packs from Open Food Facts, and ones that fail are treated as not found.
          </Callout>
        </div>
      </Section>

      <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-8 px-4 py-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">How to scan a food barcode in RepUp</h2>
        <Steps steps={STEPS} />
      </section>

      <Section tone="white" title="What a barcode can’t do" intro="Worth knowing before you rely on it for every meal.">
        <Cards
          cols={2}
          items={[
            {
              tag: 'Limit',
              title: 'Loose and home food has no barcode',
              body: (
                <>
                  Dal, sabzi, mithai by weight, street food. Search those by name, or{' '}
                  <A href="/food-photo-calorie-counter">take a photo of the plate</A>.
                </>
              ),
            },
            {
              tag: 'Limit',
              title: 'Pack numbers are as printed',
              body: 'A pack is only as right as its label. RepUp checks the maths (4 / 4 / 9), not the factory.',
            },
            {
              tag: 'Limit',
              title: 'Needs internet',
              body: 'The lookup happens online, so a scan needs a connection. Weak signal in the basement canteen? Try again upstairs.',
            },
            {
              tag: 'Good to know',
              title: 'Then it’s a normal diary entry',
              body: (
                <>
                  Tap it later to change the grams or remove it, with Undo. See the <A href="/food-diary-app">food diary</A> and{' '}
                  <A href="/macro-tracker-app">macro tracker</A>.
                </>
              ),
            },
          ]}
        />
        <p className="mt-8 max-w-2xl text-[#525252]">
          For foods without a pack, the <A href="/calories">Indian food calorie chart</A> lists calories per katori, roti and piece.
        </p>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Next packet you open, scan it first." body="Free. No ads. Food, gym and running in one app." cta="Scan your first packet" />
    </LandingShell>
  );
}
