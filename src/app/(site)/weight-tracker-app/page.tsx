import { A, Callout, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /weight-tracker-app: RepUp's body-weight log. Every claim is the app's real
 * behaviour: src/components/screens/Progress.tsx (BodyWeightCard: any date,
 * chart of the last 30, change since the first entry, delete), src/components/food/FoodScreens.tsx
 * (FoodProgress: today's weight, chart of the last 60, next to calories by day),
 * src/lib/store.ts (one entry per date: saving again replaces it), src/lib/reminders.ts
 * + src/lib/push/server.ts (weekly weigh-in: pick day and time, skipped if already logged).
 * No smart scales, no Google Fit / Apple Health, no body fat %.
 * Look: blue accent, bodyweight phone, "where it lives" table, dark "why the
 * scale jumps" band, calories split (reversed), 2-column steps.
 * Main keywords: weight tracker app, body weight log, daily weight tracker India,
 * weigh-in reminder app.
 */

const PATH = '/weight-tracker-app';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Weight Tracker App: Free Body Weight Log With a Chart | RepUp',
  description:
    'A free weight tracker app: log your body weight in kg or lb, see the trend on a chart and get a weekly weigh-in reminder, right next to your calories. No ads.',
  keywords: [
    'weight tracker app',
    'body weight log',
    'daily weight tracker India',
    'weigh-in reminder app',
    'weight chart app free',
    'weekly weigh-in tracker',
    'weight log in kg',
    'weight tracker with calorie counter',
    'track weight loss progress app',
    'weight loss graph app',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is RepUp’s weight tracker free?',
    a: 'Yes. The body weight log, the chart and the weekly weigh-in reminder are free, with no ads and no paid plan. They come with RepUp’s gym, running and calorie tracking in the same account.',
  },
  {
    q: 'Should I weigh myself daily or weekly?',
    a: 'Either works if you read the trend, not one day. Daily weight moves with water, salt and food in your stomach. Weighing at the same time each day and comparing week to week gives a clearer picture.',
  },
  {
    q: 'What is the best time to weigh yourself?',
    a: 'Morning, after the toilet and before breakfast or water, on the same scale, in similar clothes. The time matters less than keeping it the same every time.',
  },
  {
    q: 'Can I log a weigh-in from an earlier date?',
    a: 'Yes. In Workout mode, open Progress, type the weight, pick the date and tap Save. Each date holds one weight; saving again for the same date replaces it.',
  },
  {
    q: 'Does it work with a smart scale or Google Fit?',
    a: 'No. RepUp doesn’t connect to smart scales, Google Fit or Apple Health. You type the number from your scale, which takes a few seconds once a week.',
  },
  {
    q: 'Can I use kg or pounds?',
    a: 'Both. Pick kg or lb in Settings and the log and chart use that unit.',
  },
  {
    q: 'How do I set a weigh-in reminder?',
    a: 'Open Reminders, turn on Weekly weigh-in and pick a day and time. If you have already logged your weight that day, the reminder is skipped. On iPhone, reminders work once RepUp is installed to the home screen.',
  },
];

const STEPS = [
  { title: 'Turn on the weekly weigh-in', body: 'In Reminders, switch on Weekly weigh-in. Pick the day and time, say Sunday at 8:00 am.' },
  { title: 'Weigh, then type it in', body: 'Same scale, before breakfast. Type the number in Progress and tap Save. A few seconds.' },
  { title: 'Log your food the rest of the week', body: 'Your calories by day sit on the same Progress screen as the weight chart.' },
  { title: 'Look again after 2–3 weeks', body: 'Weight not moving the way you want? Change your calorie target a little and keep going.' },
];

export default function WeightTrackerAppPage() {
  return (
    <LandingShell
      path={PATH}
      accent="blue"
      jsonLd={[
        appLd('Free weight tracker: log body weight in kg or lb, see it on a chart and get a weekly weigh-in reminder, next to your calories and workouts.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Weight tracker app'),
        howToLd('How to track your weight week by week with RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Body weight · chart · weekly reminder"
        title={
          <>
            Stop reading one weigh-in. <Hl>Watch the line.</Hl>
          </>
        }
        intro="Type your weight once a week, or every morning if you like. RepUp draws the chart, shows the change since you started, and puts it next to what you ate."
        cta="Start my weight log"
        secondary={{ href: '#where', label: 'Where it lives in the app' }}
        bullets={['kg or lb', 'Weekly weigh-in reminder', 'Free, no ads']}
        mock={<PhoneMock screen="bodyweight" />}
      />

      <ShortAnswer label="What does a good weight tracker app do?">
        It makes logging take seconds and shows the trend, not just today’s number. In RepUp you type your weight, it goes on a chart
        with the change since your first entry, a weekly reminder nudges you to weigh in, and your daily calories sit on the same screen
        so you can see cause and effect.
      </ShortAnswer>

      <Section
        id="where"
        kicker="Two places, one list"
        title="Where your body weight log lives in RepUp"
        intro="Log it from the gym side or the food side. It’s the same list of weigh-ins either way."
      >
        <DataTable
          head={['', 'Workout mode → Progress', 'Food mode → Progress']}
          rows={[
            ['How you log', 'Type weight, pick any date, Save', 'Type today’s weight, Save'],
            ['Chart', 'Your last 30 weigh-ins', 'Your last 60 weigh-ins'],
            ['Also shows', 'Change since your first entry, a list you can delete from', 'Calories by day, average kcal and macros, days on target'],
            ['Good for', 'Adding old weigh-ins from a notebook', 'Checking if your calorie target is working'],
          ]}
          minWidth={600}
          caption="One weight per date. Save again on the same date and the new number replaces the old one."
        />
      </Section>

      <Section tone="dark" kicker="Before you panic" title="Why does my weight go up and down every day?" width="narrow">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
          <p>
            A salty dinner, a late meal, a hard leg day, a missed toilet trip. Any of these can push the scale up by morning without
            any fat changing. One reading tells you very little. Five or six readings on a line tell you a lot.
          </p>
          <ul className="flex list-disc flex-col gap-2 pl-5">
            <li>Weigh at the same time of day. Morning, before breakfast, works for most people.</li>
            <li>Use the same scale on the same floor. Moving it can change the reading.</li>
            <li>Similar clothes, or none. A pair of jeans weighs more than you’d think.</li>
            <li>Compare this week to last week, not today to yesterday.</li>
          </ul>
          <p className="text-white/60">
            General tips, not medical advice. Sudden weight changes you can’t explain are worth a visit to a doctor.
          </p>
        </div>
      </Section>

      <Split
        kicker="Weight + calories"
        title="See what you ate next to what the scale says"
        mock={<PhoneMock screen="food" theme="light" />}
        reverse
      >
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            A weight chart on its own tells you <i>what</i> happened. Food mode’s Progress screen puts it under your calories by day, your
            7-day average and how many days you were within 10% of your target. That’s the <i>why</i>.
          </p>
          <p>
            Your calorie target comes from your age, height, weight and activity. As your weight changes, update it so the target keeps up.
            Losing fat? Read the <A href="/calorie-counter-for-weight-loss">calorie counter for weight loss</A> page. Training too? The{' '}
            <A href="/weight-loss-workout-tracker">weight loss workout tracker</A> covers the gym side.
          </p>
        </div>
      </Split>

      <Section tone="white" kicker="Four steps" title="How to track your weight week by week">
        <Steps steps={STEPS} cols={2} />
      </Section>

      <section className="mx-auto w-full max-w-3xl px-4 pt-16 sm:px-6 md:pt-20">
        <Callout tone="note" title="What it doesn’t do">
          RepUp doesn’t sync with smart scales, Google Fit or Apple Health, and it doesn’t track body fat %. You type the number. Want a
          quick check of where you stand? Try the <A href="/bmi-calculator">BMI calculator</A> or the{' '}
          <A href="/calorie-calculator">calorie calculator</A>.
        </Callout>
      </section>

      <FaqSection faqs={FAQS} title="Weight tracker: questions" />
      <CtaBand title="One number a week. A line that tells the truth." body="Free weight tracker with a weekly reminder. No ads." cta="Start free" />
    </LandingShell>
  );
}
