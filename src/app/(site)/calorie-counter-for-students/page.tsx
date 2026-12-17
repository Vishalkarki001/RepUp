import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /calorie-counter-for-students: hostel mess, PG tiffin and canteen food.
 * Every number is from RepUp's food list (src/lib/food/foods.ts, IFCT / USDA values);
 * sums are shown so they can be checked. No rupee prices (they change by city).
 * Main keywords: calorie counter for students, hostel mess food calories,
 * PG food calorie tracker, budget high protein food India students.
 */

const PATH = '/calorie-counter-for-students';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Calorie Counter for Students: Hostel Mess Food, Free | RepUp',
  description:
    'Free calorie counter for students: log the hostel mess thali by roti and katori, snap canteen plates, and find cheap protein like eggs, soya and chana. No ads.',
  keywords: [
    'calorie counter for students',
    'hostel mess food calories',
    'PG food calorie tracker',
    'budget high protein food India students',
    'cheap protein sources for students India',
    'mess thali calories',
    'calorie counter app for college students',
    'hostel diet tracker',
    'canteen food calories',
    'hostel mein protein kaise le',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How many calories are in a hostel mess thali?',
    a: 'A typical one with 4 roti, a katori each of dal, mixed veg and rice comes to about 891 kcal and 31 g protein in RepUp’s food list. Your mess may use more oil or bigger katoris, so treat it as an estimate.',
  },
  {
    q: 'Is RepUp free for students?',
    a: 'Yes, for everyone. There are no ads, no paid tier and no student plan to sign up for. Food, gym and running tracking all come with one free account.',
  },
  {
    q: 'How do I count calories in mess food without a weighing scale?',
    a: 'Count by pieces and bowls. RepUp lists Indian foods with roti, katori and piece sizes, so you pick “4 roti” and “1 katori dal” instead of grams. For a mixed canteen plate, take a photo and fix the grams if needed.',
  },
  {
    q: 'What is the cheapest high-protein food for students in India?',
    a: 'Soya chunks, eggs, dal, chana, peanuts, milk and curd are the usual cheap ones. Soya chunks give the most protein per calorie in this list: 13 g in a 25 g handful (dry) for 86 kcal.',
  },
  {
    q: 'Can I log PG tiffin food?',
    a: 'Yes. Tiffin is usually roti, dal, sabzi and rice, so search each one and pick the number of roti and katoris. If the menu repeats, “same meal as yesterday” adds it in one tap.',
  },
  {
    q: 'Do I need to download an app?',
    a: 'No store download. RepUp runs in the browser on Android, iPhone and laptop, and you can add it to your home screen like an app. The food photo and barcode web search need internet.',
  },
];

const STEPS = [
  { title: 'Search by roti and katori', body: 'Type “roti”, “dal” or “rajma” in Hindi or English. Pick 4 roti or 1 katori instead of grams.' },
  { title: 'Photo for canteen plates', body: 'A mixed plate you can’t name piece by piece? Take a photo. Up to 10 a day, fix the grams before adding.' },
  { title: 'Barcode for packets', body: 'Instant noodles, biscuits, a protein bar: scan the barcode, or add it from the pack label once.' },
  { title: 'Repeat the mess menu', body: 'Same lunch as yesterday? One tap copies it. Change a roti count if you had more.' },
];

export default function CalorieCounterForStudentsPage() {
  return (
    <LandingShell
      path={PATH}
      accent="teal"
      jsonLd={[
        appLd('Free calorie counter for students: log hostel mess and PG food by roti and katori, photograph canteen plates, scan packet barcodes and track protein. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Calorie counter for students'),
        howToLd('How to count calories in hostel mess and canteen food', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="For hostel, PG and college canteen food"
        title={
          <>
            Calorie counter for students who eat <Hl>whatever the mess makes</Hl>
          </>
        }
        intro="You don’t cook, you can’t weigh anything, and the menu is the same five dishes on rotation. So count it the way it’s served: 4 roti, 1 katori dal, a scoop of rice."
        cta="Start free"
        secondary={{ href: '#thali', label: 'See a mess thali counted' }}
        bullets={['Free, no ads', 'Roti and katori sizes', 'Hindi or English search']}
        mock={<PhoneMock screen="food" />}
      />

      <ShortAnswer label="How do students count calories in mess food?">
        By pieces and bowls, not grams. Log your thali as 4 roti, 1 katori dal, 1 katori sabzi and 1 katori rice: in RepUp’s food list that is
        about 891 kcal and 31 g protein. Use a photo for canteen plates, scan packets by barcode, and repeat yesterday’s meal when the menu repeats.
      </ShortAnswer>

      <Section
        id="thali"
        tone="white"
        kicker="Worked example"
        title="Hostel mess food calories: one thali, counted"
        intro="A plain weekday lunch. Each line is one tap in RepUp, using the sizes the app already knows."
      >
        <DataTable
          head={['On the plate', 'Serving in RepUp', 'kcal', 'Protein']}
          highlight={2}
          rows={[
            ['Roti', '4 roti (40 g each)', '424', '14.0 g'],
            ['Dal (plain)', '1 katori (150 g)', '135', '8.7 g'],
            ['Mixed veg sabzi', '1 katori (150 g)', '137', '3.8 g'],
            ['Rice (white, cooked)', '1 katori (150 g)', '195', '4.1 g'],
            [<b key="t">Total</b>, '', <b key="k">891</b>, <b key="p">30.6 g</b>],
          ]}
          minWidth={480}
          caption="RepUp’s food list (IFCT / USDA values). 4 × 106 = 424; 424 + 135 + 137 + 195 = 891 kcal. Protein 14.0 + 8.7 + 3.8 + 4.1 = 30.6 g."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Callout title="Oily mess sabzi?">
            Set the sabzi to <b>extra oil</b>. That adds 3 g fat per 100 g, so about 40 kcal on a 150 g katori (4.5 g × 9). If the dal comes
            with a tadka on top, log dal tadka instead: 188 kcal a katori, not 135.
          </Callout>
          <Callout tone="note" title="Add a katori of curd">
            Curd is often on the mess counter. One katori (150 g) adds 90 kcal and 4.7 g protein, taking this thali to 981 kcal and 35.3 g.
          </Callout>
        </div>
      </Section>

      <Section
        tone="dark"
        kicker="PG food calorie tracker"
        title="Mess, tiffin, canteen, late-night packets: four ways to log"
        intro="Most days you’ll only need the first one."
      >
        <Steps cols={4} steps={STEPS} />
      </Section>

      <Section
        kicker="Budget protein"
        title="Cheap high-protein food for students in India"
        intro="No prices here, they change by city and month. These are the foods most hostels and kirana shops have, ranked by protein for every 100 kcal."
      >
        <DataTable
          head={['Food', 'Serving', 'kcal', 'Protein', 'Protein per 100 kcal']}
          highlight={4}
          rows={[
            ['Soya chunks (dry)', '1 handful (25 g)', '86', '13.0 g', '15.1 g'],
            ['Egg (boiled)', '1 egg (50 g)', '78', '6.3 g', '8.1 g'],
            ['Sprouts (moong)', '1 katori (100 g)', '103', '7.0 g', '6.8 g'],
            ['Dal (plain, cooked)', '1 katori (150 g)', '135', '8.7 g', '6.4 g'],
            ['Black chana (boiled)', '1 katori (100 g)', '145', '8.0 g', '5.5 g'],
            ['Milk, toned', '1 glass (250 ml)', '145', '7.8 g', '5.4 g'],
            ['Curd / dahi', '1 katori (150 g)', '90', '4.7 g', '5.2 g'],
            ['Peanuts', '1 handful (30 g)', '170', '7.7 g', '4.5 g'],
          ]}
          minWidth={600}
          caption="RepUp’s food list (IFCT / USDA values). Protein per 100 kcal = protein ÷ kcal × 100, e.g. soya 13.0 ÷ 86 × 100 = 15.1 g."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Peanuts are last on protein per calorie but still useful when you need calories too. Two boiled eggs and a handful of soya chunks
          (cooked into the mess sabzi or on their own) add 25.6 g protein for 242 kcal (6.3 × 2 + 13.0; 78 × 2 + 86). More in{' '}
          <A href="/blog/protein-per-100-calories-indian-foods">protein per 100 calories in Indian foods</A> and the{' '}
          <A href="/high-protein-vegetarian-indian-diet">high-protein vegetarian Indian diet</A>.
        </p>
      </Section>

      <Section tone="white" kicker="Canteen food calories" title="The usual canteen and late-night snacks">
        <Cards
          cols={4}
          items={[
            { tag: '248 kcal', title: 'Samosa', body: 'One piece (80 g), 4.0 g protein.' },
            { tag: '306 kcal', title: 'Poha', body: 'One plate (180 g), 6.1 g protein.' },
            { tag: '306 kcal', title: 'Instant noodles', body: 'One pack (70 g dry), 6.3 g protein.' },
            { tag: '75 kcal', title: 'Chai', body: 'One cup (150 ml) with milk and sugar.' },
            { tag: '425 kcal', title: 'Veg fried rice', body: 'One plate (250 g), 9.0 g protein.' },
            { tag: '261 kcal', title: 'Chicken momos', body: 'Steamed, a plate of 6 (150 g): 174 kcal per 100 g × 1.5.' },
            { tag: '312 kcal', title: 'Aloo paratha', body: 'One paratha (130 g), 6.8 g protein.' },
            { tag: '180 kcal', title: 'Curd rice', body: 'One katori (150 g), 4.9 g protein.' },
          ]}
        />
        <p className="mt-6 text-[#525252]">
          About 1,000 foods are in the app. Look any of them up on the <A href="/calories">Indian food calorie chart</A>, or count a plate with
          the <A href="/food-photo-calorie-counter">food photo calorie counter</A>.
        </p>
      </Section>

      <Section title="Free means free" kicker="No ads, no paid plan" width="narrow">
        <Prose>
          <p>
            RepUp costs nothing and shows no ads. There’s no premium tier holding back the barcode scanner or the protein numbers. It runs in
            the browser on Android, iPhone and laptop, and you can install it to your home screen, with no app store download.
            Log in once and the same diary is on your phone and the hostel laptop.
          </p>
          <p>Some honest limits, so you know what you’re getting:</p>
          <ul>
            <li>Mess food is an estimate. Oil, katori size and how thick the dal is change from kitchen to kitchen; home-style dishes are marked ~.</li>
            <li>The food photo needs internet and is capped at 10 photos a day.</li>
            <li>No meal plans, and it isn’t for medical diets.</li>
          </ul>
          <p>
            Never weighed food in your life? Start with <A href="/track-calories-without-weighing">counting calories without a scale</A>.
          </p>
        </Prose>
      </Section>

      <FaqSection faqs={FAQS} title="Student calorie counter questions" />
      <CtaBand title="Log today’s mess lunch in a minute." body="Free, no ads. Works in your phone’s browser." cta="Start free" />
    </LandingShell>
  );
}
