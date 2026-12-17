import Link from 'next/link';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /free-calorie-counter-no-ads: the money-and-trust angle for food mode.
 * (The gym version of this angle is /free-gym-app-no-ads; keep the "why free"
 * story in step with that page and /about.) Only claims from FOOD_FACTS and
 * APP_FACTS (src/lib/site.ts). No competitor names, features only.
 * Look: solid green hero with the barcode phone, "what's free" table straight
 * after the short answer, dark "why" band, photo split, limits cards, steps.
 * Main keywords: free calorie counter no ads, calorie counter app without
 * subscription, free calorie app no premium, calorie tracker with barcode scanner free.
 */

const PATH = '/free-calorie-counter-no-ads';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Free Calorie Counter With No Ads and No Premium Plan | RepUp',
  description:
    'RepUp is a free calorie counter with no ads and no premium plan. Barcode scan, food photo, Indian foods by the katori and every nutrient, free for everyone.',
  keywords: [
    'free calorie counter no ads',
    'calorie counter app without subscription',
    'free calorie app no premium',
    'calorie tracker with barcode scanner free',
    'free barcode scanner calorie app',
    'calorie counter no paywall',
    'free AI calorie counter',
    'calorie app without ads',
    'free macro tracker no subscription',
    'free food tracker app India',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is there a calorie counter with no ads at all?',
    a: 'Yes. RepUp has no ads anywhere: not in the food diary, not after you scan a barcode, not between meals. It also has no premium plan and no free trial that runs out.',
  },
  {
    q: 'Is the barcode scanner free?',
    a: 'Yes. Scan with the camera, use a photo of the barcode, or type the numbers. If a packet isn’t found, add it once from the label and it scans for everyone after that.',
  },
  {
    q: 'What is locked behind a subscription?',
    a: 'Nothing. There is no subscription. The only caps are the same for everyone: 10 food photos a day and 20 Ask Coach questions a day. Logging food and searching the built-in list have no daily limit.',
  },
  {
    q: 'How is RepUp free with no ads?',
    a: 'RepUp is a small independent project, built and run by one developer, Vishal Karki, in Almora, India. It started as his own tracker for gym, runs and food and is kept free on purpose. Your data is never sold to pay for it.',
  },
  {
    q: 'Do I need to give a card or phone number?',
    a: 'No. You sign up with an email address or a Google account so your diary is saved. No card, no phone number, nothing to cancel later.',
  },
  {
    q: 'Does it work on iPhone and Android?',
    a: 'Yes. RepUp runs in the browser and installs to the home screen on Android and iPhone, and works on a laptop too. It isn’t downloaded from an app store. Your diary is the same on every device you log in on.',
  },
];

const STEPS = [
  { title: 'Open RepUp', body: 'Go to getrepup.vercel.app in Chrome or Safari. Nothing to download from a store.' },
  { title: 'Sign up with email or Google', body: 'No card. No trial. Then switch to Food mode from the account menu.' },
  { title: 'Set your target and log a meal', body: 'Fill in age, height and weight for a calorie target, or type your own. Then add breakfast.' },
];

const FREE: [string, string, string][] = [
  ['Food diary: breakfast, lunch, dinner, snacks', 'Free', 'No limit'],
  ['About 1,000 built-in foods, Hindi and Hinglish search', 'Free', 'No limit'],
  ['Barcode scan (camera, photo or typed number)', 'Free', 'No cap on scans; web search for unknown packs has a daily cap'],
  ['Add a packet from its label', 'Free', 'Shared with everyone after'],
  ['Food photo: calories from a picture of your plate', 'Free', '10 photos a day'],
  ['Calorie target (Mifflin–St Jeor) or your own numbers', 'Free', 'No limit'],
  ['Protein, carbs, fat and 13 more nutrients with % Daily Value', 'Free', 'Where the food’s source measured them'],
  ['Progress: calories by day, streak, body weight chart', 'Free', 'No limit'],
  ['Water tracker and PDF download of a day', 'Free', 'No limit'],
  ['Ask Coach about your food and training', 'Free', '20 questions a day'],
  ['Meal and water reminders', 'Free', 'iPhone: installed app only'],
  ['Gym log and GPS run tracker, same account', 'Free', 'No limit'],
];

export default function FreeCalorieCounterNoAdsPage() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free calorie counter with no ads and no premium plan: Indian foods, barcode scan, food photo, protein, macros and every nutrient for everyone.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Free calorie counter with no ads'),
        howToLd('How to start using RepUp’s free calorie counter', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        variant="green"
        kicker="No ads · no premium · no trial"
        title={
          <>
            A calorie counter where <Hl variant="green">nothing is locked.</Hl>
          </>
        }
        intro="Barcode scan, food photo, Indian foods by the katori, protein and every nutrient. All of it is free for every account. There is no paid version to upgrade to."
        cta="Start counting free"
        secondary={{ href: '#whats-free', label: 'See the full list' }}
        bullets={['No ads', 'No card needed', 'Barcode scan included']}
        mock={<PhoneMock screen="barcode" />}
      />

      <ShortAnswer label="Is there a free calorie counter with no ads?">
        Yes. <b>RepUp</b> is a calorie counter with <b>no ads, no subscription and no premium tier</b>. The barcode scanner, food photo,
        Indian food list, calorie target and all nutrients are free for everyone. The only caps are the same for every account: 10 food
        photos and 20 coach questions a day.
      </ShortAnswer>

      <Section
        id="whats-free"
        tone="white"
        kicker="The whole list"
        title="What’s free in RepUp’s calorie counter"
        intro="Every row below is in the free app, because the free app is the only app."
      >
        <DataTable head={['Feature', 'Price', 'Limit']} highlight={1} rows={FREE} minWidth={560} />
      </Section>

      <Section tone="dark" kicker="The honest answer" title="Why is it free with no ads?" width="narrow">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
          <p>
            RepUp is built and run by one developer, Vishal Karki, in Almora, Uttarakhand. It started as his own tracker. He lifts, runs
            and watches his food, and he wanted all three in one place instead of three different apps.
          </p>
          <p>
            It is kept free on purpose. There are no ads to pay for it, and no data is sold to pay for it: no advertising cookies, nothing
            shared with advertisers. More on the{' '}
            <Link href="/about" className="font-medium text-white underline underline-offset-4">
              about page
            </Link>{' '}
            and in the{' '}
            <Link href="/privacy" className="font-medium text-white underline underline-offset-4">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </Section>

      <Split
        kicker="Free doesn’t mean basic"
        title="Scan a packet. Or just photograph the plate."
        mock={<PhoneMock screen="food-photo" theme="light" />}
        reverse
      >
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[
            ['Barcode, three ways', 'Point the camera, pick a photo of the barcode, or type the numbers if the print is bent.'],
            ['Food photo', 'AI lists each food with grams and calories in about 5 seconds. You check the grams and add.'],
            ['Every food is checked', 'Calories must match protein, carbs and fat (4 / 4 / 9 kcal per gram).'],
            ['Indian servings', 'Roti, katori, piece. Home dishes have a less, normal or extra oil setting.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[#525252]">
          More on the <A href="/barcode-calorie-scanner">barcode calorie scanner</A> and the{' '}
          <A href="/food-photo-calorie-counter">food photo calorie counter</A>.
        </p>
      </Split>

      <Section
        kicker="Fine print, in big print"
        title="What free doesn’t cover"
        intro="We’d rather you hear the limits from us than find them halfway through a week."
      >
        <Cards
          items={[
            { tag: 'Cap', title: '10 food photos a day', body: 'Enough for three meals and snacks. Search and barcode have no cap, so you’re never stuck.' },
            { tag: 'Cap', title: '20 coach questions a day', body: 'Ask Coach reads your own diary and answers in Hindi or English. General advice, not medical.' },
            { tag: 'Needs internet', title: 'Photo and web lookups', body: 'A food photo is checked online. So is a barcode that isn’t in RepUp’s list yet.' },
            { tag: 'Estimate', title: 'Home-cooked food', body: 'Dal and sabzi are typical recipes marked “~”. Your kitchen may use more or less oil.' },
            { tag: 'Not included', title: 'Meal plans', body: 'RepUp counts what you eat. It doesn’t write a diet for you, and it isn’t for medical diets.' },
            { tag: 'Account', title: 'Email or Google sign-in', body: 'So your diary is saved and syncs between phone and laptop. No card, no phone number.' },
          ]}
        />
      </Section>

      <Section tone="white" kicker="Takes a minute" title="How to start with the free calorie counter">
        <Steps steps={STEPS} />
        <div className="mt-8 max-w-3xl">
          <Callout tone="note">
            Not sure what target to set? Try the <A href="/calorie-calculator">calorie calculator</A> first. Want the protein number on
            its own? See the <A href="/protein-tracker-app">protein tracker</A>. If you also train, the{' '}
            <A href="/free-gym-app-no-ads">gym side of RepUp</A> is free in the same way.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} title="Free calorie counter: questions" />
      <CtaBand title="No ads. No premium. Just your food." body="Free calorie counter with barcode scan and food photo." cta="Start free" />
    </LandingShell>
  );
}
