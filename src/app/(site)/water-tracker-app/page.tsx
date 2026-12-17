import { Minus, Plus } from 'lucide-react';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /water-tracker-app: the Water row in RepUp's food diary (src/components/food/FoodScreens.tsx:
 * WATER_GOAL 8 glasses of 250 ml, + / −) and the "Drink water" reminder (src/lib/reminders.ts:
 * 11:00, 15:00, 19:00, skipped once 8 glasses are logged). Kept modest: it is a glass counter.
 * Main keywords: water tracker app, water intake tracker, drink water reminder app,
 * how many glasses of water a day app. (/water-intake-calculator owns "water intake calculator".)
 */

const PATH = '/water-tracker-app';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Water Tracker App: Count Glasses, Get a Nudge to Drink | RepUp',
  description:
    'A free water tracker app inside RepUp: tap + for each 250 ml glass, see litres for the day, and get a nudge to drink water at 11 am, 3 pm and 7 pm. No ads.',
  keywords: [
    'water tracker app',
    'water intake tracker',
    'drink water reminder app',
    'how many glasses of water a day app',
    'water tracker app free',
    'daily water log',
    'water glass counter',
    'hydration tracker app India',
    'paani peene ka reminder app',
    '8 glasses of water tracker',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is there a free water tracker app with no ads?',
    a: 'Yes. RepUp’s water tracker is part of its free food diary, with no ads and no paid tier. Tap + for each glass and it shows the glasses and litres for the day.',
  },
  {
    q: 'How much is one glass in the water tracker?',
    a: 'One glass is 250 ml. So 4 glasses is 1 litre, 8 glasses is 2 litres and 12 glasses is 3 litres.',
  },
  {
    q: 'How many glasses of water a day does RepUp aim for?',
    a: 'The app shows 8 glasses (2 litres) as the day’s mark, and you can keep adding past it. How much you need depends on your weight, the heat and exercise, so check the water intake calculator for your own number.',
  },
  {
    q: 'Does RepUp remind me to drink water?',
    a: 'Yes. Turn on “Drink water” in Reminders and you get a nudge at 11 am, 3 pm and 7 pm showing your glasses so far. Once you reach 8 glasses, the rest of that day’s nudges are skipped.',
  },
  {
    q: 'Do water reminders work on iPhone?',
    a: 'Yes, once RepUp is on your home screen: in Safari tap Share, then Add to Home Screen, and turn the reminder on from there. iPhone only allows web app notifications from an installed app. On Android, use Chrome.',
  },
  {
    q: 'Does chai or milk count towards my water?',
    a: 'No. Chai, milk, chaas and other drinks you log as food add their calories to your diary but not to the water count. The water row only counts the glasses you tap.',
  },
];

const STEPS = [
  { title: 'Open Food mode', body: 'Switch to Food mode from the account menu. The Water row sits under your meals for the day.' },
  { title: 'Tap + after a glass', body: 'Each tap adds one 250 ml glass. Tapped twice by mistake? Tap −.' },
  { title: 'Turn on the reminder', body: 'In Reminders, switch on “Drink water”. Nudges come at 11 am, 3 pm and 7 pm until you’ve had 8 glasses.' },
];

export default function WaterTrackerAppPage() {
  return (
    <LandingShell
      path={PATH}
      accent="blue"
      jsonLd={[
        appLd('Free water tracker inside a gym, running and calorie app: count 250 ml glasses a day, see litres, and get drink water reminders at 11 am, 3 pm and 7 pm.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Water tracker app'),
        howToLd('How to track your water intake in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        variant="light"
        kicker="Water tracker · part of the free food diary"
        title={
          <>
            Water tracker app: one tap per glass, <Hl variant="light">a nudge when you forget</Hl>
          </>
        }
        intro="No bottle to sync, no setup. Each glass is 250 ml, the row shows litres for the day, and three reminders keep you going on days you sit at a desk till evening."
        cta="Start free"
        secondary={{ href: '#glasses', label: 'Glasses to litres' }}
        bullets={['250 ml a glass', 'Reminders at 11, 3 and 7', 'Free, no ads']}
        mock={<WaterRow />}
      />

      <ShortAnswer label="How does RepUp’s water tracker work?">
        Open Food mode and find the Water row under your meals. Tap + each time you finish a glass. Every glass counts as 250 ml, so 8 glasses
        is 2 litres. Turn on the water reminder and RepUp nudges you at 11 am, 3 pm and 7 pm, and stops for the day once you reach 8 glasses.
      </ShortAnswer>

      <Section
        id="glasses"
        tone="white"
        kicker="Quick sums"
        title="How many glasses of water is 2 litres?"
        intro="Eight. In RepUp one glass is 250 ml, so four glasses make a litre."
        width="narrow"
      >
        <DataTable
          head={['Glasses (250 ml)', 'Litres']}
          highlight={1}
          rows={[
            ['4 glasses', '1 L'],
            ['6 glasses', '1.5 L'],
            ['8 glasses (the mark in the app)', '2 L'],
            ['10 glasses', '2.5 L'],
            ['12 glasses', '3 L'],
            ['16 glasses', '4 L'],
          ]}
          minWidth={340}
          caption="Your own need depends on body weight, heat and exercise. Work it out with the water intake calculator."
        />
        <p className="mt-6 text-[#525252]">
          For a number based on your weight, workouts and the weather, use the <A href="/water-intake-calculator">water intake calculator</A>. Then
          track it here.
        </p>
      </Section>

      <Section
        tone="dark"
        kicker="Drink water reminder"
        title="Three nudges a day, and they stop when you’re done"
        intro="Turn on “Drink water” in Reminders from the account menu. The times are fixed."
      >
        <Cards
          cols={4}
          items={[
            { tag: '11 am', title: 'Mid-morning', body: 'Shows how many glasses you’ve had so far, for example “3 of 8 glasses so far today”.' },
            { tag: '3 pm', title: 'After lunch', body: 'The slow part of the day, when a bottle on the desk tends to sit untouched.' },
            { tag: '7 pm', title: 'Evening', body: 'One last nudge, early enough that you aren’t drinking it all at bedtime.' },
            { tag: '8 glasses', title: 'Done for the day', body: 'Reach 8 and the remaining nudges for that day are skipped. No nagging.' },
          ]}
        />
      </Section>

      <Split title="Why water sits in your food diary" kicker="One screen for the day" mock={<PhoneMock screen="food" />}>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[
            ['Next to your meals', 'Breakfast, lunch, dinner, snacks, then water. One look at the day tells you what’s missing.'],
            ['Fix a past day', 'Forgot to tap yesterday? Pick that day in the week strip and add the glasses.'],
            ['In the day’s PDF', 'Download any day as a PDF and the water line is in it, with glasses and litres.'],
            ['Coach can see it', 'Ask Coach reads your glasses for the last 7 days, so “Am I drinking enough?” gets your real count.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
      </Split>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">Start tracking water in three steps</h2>
        <Steps steps={STEPS} />
      </section>

      <Section kicker="Honest notes" title="A glass counter, nothing more" width="narrow">
        <Prose>
          <p>The water tracker is deliberately simple. Know what it doesn’t do before you start:</p>
          <ul>
            <li>Each tap is one 250 ml glass. You can’t enter a bottle size or type millilitres.</li>
            <li>The mark is 8 glasses for everyone. You can go past it, but you can’t change the number.</li>
            <li>Chai, milk and chaas logged as food don’t add to the water count.</li>
            <li>It doesn’t connect to smart bottles, watches or other apps.</li>
            <li>On iPhone, reminders need RepUp installed to the home screen.</li>
          </ul>
        </Prose>
        <div className="mt-8">
          <Callout title="Hot day, long run?">
            You sweat a lot more in Indian summers. Read <A href="/running-in-hot-weather">running in hot weather</A>, and if you log food too,
            see <A href="/blog/chai-calories">how many calories your chai adds</A>.
          </Callout>
          <p className="mt-6 text-[#525252]">
            Water is one of several nudges: see all of them on the <A href="/workout-reminder-app">workout reminder app</A> page. Logging meals
            too? The <A href="/food-diary-app">food diary</A> is the same screen.
          </p>
        </div>
      </Section>

      <FaqSection faqs={FAQS} title="Water tracker questions" />
      <CtaBand
        title="Tap your first glass today."
        body="Free, no ads. Water, food, gym and running in one app."
        cta="Start free"
      />
    </LandingShell>
  );
}

/** A drawn copy of the app's Water row (glasses, litres, − / +) with glass dots. Example numbers. */
function WaterRow() {
  const had = 5;
  return (
    <figure
      role="img"
      aria-label="RepUp water row example: 5 of 8 glasses, 1.25 litres, with minus and plus buttons"
      className="w-full max-w-sm rounded-3xl border border-[#e5e5e5] bg-white p-6 shadow-xl shadow-black/5"
    >
      <div aria-hidden className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-[#525252]">Today · Water</p>
          <span className="rounded-full bg-[color:var(--ac-soft)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--ac-ink)]">Example</span>
        </div>
        <div className="grid grid-cols-8 gap-1.5">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="flex h-14 items-end overflow-hidden rounded-b-lg rounded-t-sm border-2 border-[color:var(--ac-line)] bg-[#f8fafc]">
              <div className="w-full bg-[color:var(--ac-bright)]" style={{ height: i < had ? '80%' : '0%' }} />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-[#e5e5e5] px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="font-semibold tabular-nums">
              {had} / 8 glasses
            </p>
            <p className="text-xs text-[#737373] tabular-nums">Water · {had * 0.25} L</p>
          </div>
          <span className="flex size-9 items-center justify-center rounded-lg border border-[#d4d4d4] text-[#404040]">
            <Minus className="size-4" />
          </span>
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#00c853] text-[#04140a]">
            <Plus className="size-4" />
          </span>
        </div>
        <p className="text-center text-xs text-[#737373]">Next nudge 3 pm · stops at 8 glasses</p>
      </div>
    </figure>
  );
}
