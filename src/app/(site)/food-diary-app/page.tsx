import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /food-diary-app: RepUp's food diary (Food mode). Claims from FOOD_FACTS
 * (src/lib/site.ts) and src/components/food (Mon–Sun strip with swipe for
 * other weeks, Same as yesterday, Recent foods, Undo, PDF of a day). Food
 * numbers from RepUp's own list. Main keywords: food diary app, meal tracker
 * app, food log app, what I eat in a day tracker, meal journal app.
 */

const PATH = '/food-diary-app';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Food Diary App: Log Every Meal, Indian Food Included | RepUp',
  description:
    'A free food diary for Indian meals: breakfast, lunch, dinner and snacks by day. Log by search, barcode or photo, copy yesterday’s meal in a tap, download a PDF.',
  keywords: [
    'food diary app',
    'meal tracker app',
    'food log app',
    'what I eat in a day tracker',
    'meal journal app',
    'daily food diary India',
    'free food diary app',
    'meal log app for Indian food',
    'diet diary app',
    'roz ka khana likhne wala app',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Can I log food for yesterday or last week?',
    a: 'Yes. Tap any day in the Mon–Sun strip at the top of the diary, and swipe the strip sideways to go to another week. Days with food logged have a small dot.',
  },
  {
    q: 'How do I repeat the same meal as yesterday?',
    a: 'If a meal is still empty today and you logged it yesterday, a “Same as yesterday” button shows next to it. One tap copies every food from yesterday’s meal.',
  },
  {
    q: 'Can I edit or delete something I logged?',
    a: 'Yes. Tap the food to change the amount or the meal, or remove it. Removing shows an Undo button in case you tapped by mistake.',
  },
  {
    q: 'Can I download my food diary?',
    a: 'Yes, one day at a time. “Download this day as PDF” at the bottom of the diary saves that day’s meals, calories and macros, which is handy to share with a trainer.',
  },
  {
    q: 'Can I search foods in Hindi?',
    a: 'Yes. Search understands Hindi and Hinglish names like dahi, anda, kela and chawal, and forgives typos. About 1,000 foods are built in, with katori, roti and piece sizes.',
  },
  {
    q: 'Does the food diary give me a meal plan?',
    a: 'No. RepUp records what you eat and shows calories, protein, carbs and fat against your target. It doesn’t plan meals and isn’t made for medical diets.',
  },
];

export default function FoodDiaryAppPage() {
  return (
    <LandingShell
      path={PATH}
      accent="rose"
      jsonLd={[
        appLd('Free food diary with Indian food: breakfast, lunch, dinner and snacks by day, logged by search, barcode or photo, with calories, protein and macros.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Food diary app'),
      ]}
    >
      <Hero
        kicker="Food diary · Indian meals · free"
        title={
          <>
            A food diary that <Hl>remembers yesterday’s lunch.</Hl>
          </>
        }
        intro="Breakfast, lunch, dinner and snacks for every day of the week. Log by search, barcode or a photo of your plate, copy a meal from yesterday in one tap, and fix anything later."
        cta="Start my food diary"
        secondary={{ href: '#day', label: 'See a logged day' }}
        bullets={['Mon–Sun at a glance', 'Same meal as yesterday', 'PDF of any day']}
        mock={<PhoneMock screen="food" theme="light" />}
      />

      <ShortAnswer label="What is the easiest way to keep a food diary?">
        Log each meal right after you eat it, on your phone, in the portions you actually use: one katori, two roti, a plate. In RepUp the day
        is split into breakfast, lunch, dinner and snacks, foods you had before show up first with your usual amount, and a meal you repeat
        is one tap.
      </ShortAnswer>

      <section id="day" className="mx-auto w-full max-w-4xl scroll-mt-8 px-4 pb-20 sm:px-6">
        <h2 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl">What I eat in a day, logged</h2>
        <p className="mb-8 max-w-2xl text-lg leading-relaxed text-[#525252]">
          An ordinary weekday with a home tiffin. Four meals, eleven foods, and this is how the diary adds it up.
        </p>
        <DataTable
          head={['Meal', 'What', 'kcal', 'Protein']}
          highlight={2}
          rows={[
            ['Breakfast', '2 idli, 1 katori sambar, 1 cup chai', '296', '10.5 g'],
            ['Lunch', '2 roti, 1 katori aloo gobi, 1 katori dal', '499', '19.2 g'],
            ['Snacks', '1 cup chai, 1 banana', '164', '3.5 g'],
            ['Dinner', '1 katori rice, 1 katori rajma, 1 katori curd', '480', '17.8 g'],
            ['Day', 'Four meals', '1,439', '51.0 g'],
          ]}
          caption="Values from RepUp’s food list (IFCT, Indian Nutrient Databank, USDA). Chai = milk and sugar, 150 ml. Home dishes are estimates (~)."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          The two cups of chai are 150 kcal of that day (2 × 75). Easy to forget, which is why a diary beats memory. More in{' '}
          <A href="/blog/chai-calories">how many calories are in your chai</A>.
        </p>
      </section>

      <Section
        tone="dark"
        kicker="Getting food in"
        title="Five ways to add a meal to your food log"
        intro="Use whichever is quickest for that meal. They all land in the same diary."
      >
        <Cards
          items={[
            { tag: 'Search', title: 'Type it, in Hindi or English', body: 'Dahi, anda, rajma chawal. Typos are fine. Foods you’ve had come first, with your last amount.' },
            {
              tag: 'Barcode',
              title: 'Scan the packet',
              body: (
                <>
                  Biscuits, oats, namkeen. Camera, photo of the barcode, or type the numbers. <A href="/barcode-calorie-scanner">How it works</A>.
                </>
              ),
            },
            {
              tag: 'Photo',
              title: 'Snap the plate',
              body: (
                <>
                  Each food with grams and calories in about 5 seconds, 10 photos a day. <A href="/food-photo-calorie-counter">Food photo</A>.
                </>
              ),
            },
            { tag: 'Repeat', title: 'Same as yesterday', body: 'Same poha every morning? One tap copies yesterday’s breakfast into today.' },
            { tag: 'Quick', title: 'Quick add calories', body: 'Wedding buffet, office party. Type a name and the kcal, add protein, carbs and fat if you know them.' },
            { tag: 'Water', title: 'Glasses of water', body: 'Tap + after each glass (250 ml). It sits at the bottom of the same day.' },
          ]}
        />
      </Section>

      <Split reverse kicker="Fixing mistakes" title="Logged two roti instead of three? Tap it." mock={<PhoneMock screen="food-photo" theme="light" />}>
        <ul className="flex flex-col gap-5">
          {[
            ['Edit any food', 'Tap it to change the amount, the unit or the meal. Calories and macros update.'],
            ['Remove with Undo', 'Remove a food and an Undo button pops up, in case your thumb slipped.'],
            ['Go back in time', 'Forgot Tuesday’s dinner? Tap Tuesday in the Mon–Sun strip and add it there. Swipe for older weeks.'],
            ['Keep a copy', 'Download any day as a PDF with every meal, calories and macros.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-[15px] leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
      </Split>

      <Section width="narrow" title="Why keep a meal journal at all?">
        <Prose>
          <p>
            Because the big meals aren’t the problem. Most of us remember lunch. We forget the extras: a second cup of chai (75 kcal), a small bowl
            of namkeen (159 kcal), a teaspoon of ghee on the dal (45 kcal). Written down, they stop hiding.
          </p>
          <p>
            A diary also shows patterns a single day can’t. RepUp’s progress screen shows calories for each of the last 7 days, your average
            protein, carbs and fat, how many days you were on target, and how many days in a row you’ve logged.
          </p>
          <p>
            Eat mostly at home? See <A href="/home-cooked-food-calorie-counter">counting calories in home-cooked food</A>. No kitchen scale? Read{' '}
            <A href="/track-calories-without-weighing">how to track calories without weighing</A>.
          </p>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="What it won’t do">
            No meal plans, no diet charts. Home dishes are typical recipes (marked ~), so your mother’s dal may differ. The photo check needs
            internet. RepUp is a record of what you ate, not medical advice.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Tonight’s dinner can be entry number one." body="Free. No ads. Works on Android, iPhone and laptop." cta="Start my food diary" />
    </LandingShell>
  );
}
