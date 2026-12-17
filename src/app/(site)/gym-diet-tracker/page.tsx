import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /gym-diet-tracker: Workout mode + Food mode in one account, the Sunday
 * "Your week" report (src/lib/weekly.ts, src/components/WeeklyReport.tsx) and
 * Ask Coach reading both. Claims only from APP_FACTS / RUN_FACTS / FOOD_FACTS
 * (src/lib/site.ts) and src/lib/food/core.ts (goalFor: +300 kcal, 1.6 / 2 g per kg).
 * Main keywords: gym diet tracker, workout and diet tracker app, fitness and
 * nutrition app, gym and calorie tracker in one app.
 */

const PATH = '/gym-diet-tracker';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Gym Diet Tracker: Log Workouts and Meals in One App | RepUp',
  description:
    'RepUp is a free gym diet tracker: sets and kg in Workout mode, meals and protein in Food mode, and one Sunday report with gym, runs, food and weight. No ads.',
  keywords: [
    'gym diet tracker',
    'workout and diet tracker app',
    'fitness and nutrition app',
    'gym and calorie tracker in one app',
    'workout and meal tracker',
    'gym diet app India',
    'diet and workout log app free',
    'gym protein and workout tracker',
    'gym aur diet tracker app',
    'weekly fitness and diet report',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is there one app for gym workouts and diet tracking?',
    a: 'Yes. RepUp has a Workout mode for sets, reps and kg and a Food mode for meals, calories and protein. Both live in one free account, and you switch between them from the account menu.',
  },
  {
    q: 'Is the gym diet tracker free?',
    a: 'Yes. RepUp is free with no ads and no paid tier. Workouts, food, runs, the weekly report and Ask Coach all come with the same free account.',
  },
  {
    q: 'How much protein does RepUp set for muscle gain?',
    a: 'On the Build muscle goal, protein is 1.6 g per kg of body weight, so 112 g for a 70 kg lifter. On Lose fat it is 2 g per kg, to help keep muscle. You can also type your own calories and protein, carbs and fat in %.',
  },
  {
    q: 'Are gym calories added back to my food target?',
    a: 'No. Your daily target comes from the activity level you choose once, such as “Gym or sport 3–5 days a week”, so a leg day and a rest day have the same target. Pick the activity level that matches a normal week.',
  },
  {
    q: 'Does it know Indian gym food?',
    a: 'Yes. About 1,000 foods are built in with Indian servings like a katori of dal, one roti or one boiled egg, and you can search in Hindi or Hinglish (anda, dahi, chana). A scoop of whey and packaged foods by barcode are there too.',
  },
  {
    q: 'What is in the weekly report?',
    a: 'Every Sunday at 7 pm, “Your week” shows your gym days, sets and kg lifted with new personal bests, your running km, the days you logged food with average calories and protein, and your weight change. Only the parts you used are shown.',
  },
  {
    q: 'Can I use it on my phone and laptop?',
    a: 'Yes. Log in with email or Google and the same workouts and meals show on Android, iPhone and laptop. Install it from the browser to your home screen; there is no Play Store download.',
  },
];

const STEPS = [
  { title: 'Log one workout', body: 'In Workout mode, pick today’s exercises and log each set in kg and reps. Next time RepUp shows what you lifted and a target.' },
  { title: 'Set a food goal', body: 'Switch to Food mode. Enter age, height, weight and activity, then pick Build muscle, Maintain or Lose fat.' },
  { title: 'Log what you eat', body: 'Add meals by search, barcode or photo. Roti by the piece, dal by the katori, eggs one at a time.' },
  { title: 'Check Sunday’s report', body: 'On Sunday at 7 pm “Your week” puts gym, runs, food and weight side by side. Ask Coach what to change.' },
];

export default function GymDietTrackerPage() {
  return (
    <LandingShell
      path={PATH}
      accent="violet"
      jsonLd={[
        appLd('Free gym and diet tracker: log sets, reps and kg, count calories and protein in Indian food, and get one weekly report for gym, runs, food and weight.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Gym diet tracker'),
        howToLd('How to track your gym workouts and diet together in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Workout mode + Food mode · one free account"
        title={
          <>
            Gym diet tracker: your sets and your meals <Hl>in one app</Hl>
          </>
        }
        intro="Log bench press at 7 pm. Log the dal, roti and paneer at 9 pm. Same app, same account, and on Sunday evening one report shows whether the food kept up with the training."
        cta="Start free"
        secondary={{ href: '#week', label: 'See the weekly report' }}
        bullets={['Free, no ads', 'Indian food by katori and roti', 'Report every Sunday']}
        mock={<PhoneMock screen="log" />}
      />

      <ShortAnswer label="What is a gym diet tracker?">
        An app that keeps your training and your eating in one place, so you can see if the food matches the work. In RepUp you log sets, reps
        and kg in Workout mode, and meals, calories and protein in Food mode. One free account holds both, and a Sunday report shows gym, runs,
        food and weight together.
      </ShortAnswer>

      <Section
        tone="dark"
        kicker="One account, three modes"
        title="Workout, running and food: switch from the account menu"
        intro="Most people use two of the three. Whichever mode is open, your data stays in the same place and syncs to your phone and laptop."
      >
        <Cards
          items={[
            {
              tag: 'Workout mode',
              title: 'Every set, in kg',
              body: 'A weekly plan by day, kg and reps for each set, and what you lifted last time with a target for today. Charts per exercise and a body-weight log.',
            },
            {
              tag: 'Food mode',
              title: 'Every meal, with protein',
              body: 'Breakfast, lunch, dinner and snacks with calories, protein, carbs and fat. About 1,000 foods built in, plus barcode scan and food photo.',
            },
            {
              tag: 'Running mode',
              title: 'Cardio days too',
              body: 'GPS distance, pace and splits for runs and walks, or add a treadmill run by hand. Tracking needs the screen on and RepUp open.',
            },
          ]}
        />
      </Section>

      <Split
        reverse
        kicker="Food mode for lifters"
        title="A calorie and protein target built for training"
        mock={<PhoneMock screen="food" theme="light" />}
      >
        <Prose>
          <p>
            Enter your age, height, weight and how active you are. RepUp works out your maintenance calories (Mifflin–St Jeor) and gives you
            three goals to pick from.
          </p>
          <ul>
            <li>
              <b>Build muscle:</b> maintenance plus 300 kcal, for slow gain (about ¼ kg a week). Protein 1.6 g per kg: a 70 kg lifter gets 112 g
              (1.6 × 70).
            </li>
            <li>
              <b>Lose fat:</b> about 500 kcal under maintenance (about ½ kg a week), protein 2 g per kg to keep muscle.
            </li>
            <li>
              <b>Your own numbers:</b> type the calories, then protein, carbs and fat in %. Grams are worked out for you.
            </li>
          </ul>
          <p>
            Not sure what to aim for? Work it out first with the <A href="/protein-calculator">protein calculator</A>. Bulking? The{' '}
            <A href="/bulking-calorie-tracker">bulking calorie tracker</A> page goes deeper on the surplus.
          </p>
        </Prose>
      </Split>

      <Section
        id="week"
        kicker="Sunday, 7 pm"
        title="“Your week”: gym, runs, food and weight on one screen"
        intro="A notification comes on Sunday evening (you can turn it off). Open it and the whole Monday to Sunday is there in numbers. Parts you didn’t use stay hidden."
      >
        <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <DataTable
            head={['Part', 'What it shows']}
            rows={[
              ['Gym', 'Days trained (and the change from last week), sets done, total kg lifted, new personal bests'],
              ['Running', 'Kilometres (and the change from last week), number of runs, time, longest run, best pace'],
              ['Food', 'Days logged out of 7, average calories a day against your target, days you hit your protein'],
              ['Weight', 'Your latest weight and how much it moved during the week'],
            ]}
            minWidth={440}
          />
          <WeekCard />
        </div>
        <p className="mt-8 max-w-2xl text-[#525252]">
          Tap Share and the week becomes a picture you can send to your gym group. You can open older weeks from the same screen, or any time
          from <b>Your week</b> in the account menu.
        </p>
      </Section>

      <Section
        tone="white"
        kicker="Ask Coach"
        title="Ask about your training and your food in the same chat"
        width="narrow"
      >
        <Prose>
          <p>
            Ask Coach is the AI helper inside RepUp. With each question it reads your own data: a summary of the last 4 weeks, and the last 7 days
            day by day, with every set, every run, each meal’s foods and your water. So it can answer questions that need both sides:
          </p>
          <ul>
            <li>“I did legs yesterday. Did I eat enough protein after?”</li>
            <li>“My squat hasn’t moved in three weeks. Is it my food or my training?”</li>
            <li>“Kal gym nahi gaya, aaj kitni calories khaun?”</li>
          </ul>
          <p>
            It replies in English, Hindi or Hinglish, 20 questions a day. It gives general advice, not medical advice, and if something isn’t logged
            it says so instead of guessing. More on the food side: <A href="/ai-nutrition-coach">AI nutrition coach</A>.
          </p>
        </Prose>
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">How to track workouts and diet together</h2>
        <Steps cols={4} steps={STEPS} />
        <div className="mt-8 max-w-3xl">
          <Callout tone="note" title="One thing it doesn’t do">
            Gym sessions don’t add calories back to your food target. The target comes from the activity level you pick once, so a heavy leg day
            and a rest day get the same number. Runs show an estimated calorie burn (marked ~) on the run itself. RepUp also doesn’t write meal
            plans: you eat your own food and log it.
          </Callout>
        </div>
      </section>

      <Section tone="white" kicker="Keep reading" title="Related guides">
        <Cards
          cols={4}
          items={[
            { title: 'Gym + running', body: <A href="/gym-and-running-tracker">Lifts and runs in one tracker</A> },
            { title: 'Bulking', body: <A href="/bulking-calorie-tracker">Track a clean surplus</A> },
            { title: 'Protein', body: <A href="/blog/protein-per-100-calories-indian-foods">Protein per 100 calories in Indian foods</A> },
            { title: 'Progress', body: <A href="/progressive-overload-tracker">Progressive overload tracker</A> },
          ]}
        />
      </Section>

      <FaqSection faqs={FAQS} title="Gym diet tracker questions" />
      <CtaBand title="Log today’s workout and today’s food." body="Free, no ads. Gym, running and food in one account." cta="Start free" />
    </LandingShell>
  );
}

/** A drawn example of the "Your week" summary, clearly marked as an example (made-up person). */
function WeekCard() {
  const rows: [string, string][] = [
    ['Gym', '4 days · 58 sets'],
    ['Running', '9.6 km in 2 runs'],
    ['Food', 'logged 6 of 7 days'],
    ['Protein', 'hit on 4 of 6 days'],
    ['Weight', '−0.3 kg'],
  ];
  return (
    <figure className="rounded-2xl border border-[#e5e5e5] bg-white p-5" aria-label="Example weekly report for a made-up person">
      <figcaption className="flex items-center justify-between gap-2">
        <span className="font-semibold">Your week</span>
        <span className="rounded-full bg-[color:var(--ac-soft)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--ac-ink)]">Example</span>
      </figcaption>
      <p className="mt-1 text-sm text-[#737373]">Monday to Sunday</p>
      <ul className="mt-4 divide-y divide-[#ededed]">
        {rows.map(([k, v]) => (
          <li key={k} className="flex items-center justify-between gap-3 py-2.5 text-[15px]">
            <span className="text-[#525252]">{k}</span>
            <span className="font-semibold tabular-nums">{v}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-[#737373]">Numbers for a made-up person, to show the layout.</p>
    </figure>
  );
}
