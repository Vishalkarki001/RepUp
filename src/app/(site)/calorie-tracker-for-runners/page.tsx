import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /calorie-tracker-for-runners: running mode + food mode in one account.
 * Claims only from RUN_FACTS / FOOD_FACTS (src/lib/site.ts). Run calories use
 * RepUp's own rule (src/lib/run/core.ts estimateCalories: 1 kcal × kg × km for a run,
 * latest logged body weight or 70 kg). Food numbers are RepUp's food list.
 * Main keywords: calorie tracker for runners, running and diet app, nutrition app
 * for runners India, how much to eat for running.
 */

const PATH = '/calorie-tracker-for-runners';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Calorie Tracker for Runners: Log Runs and Meals Free | RepUp',
  description:
    'A free calorie tracker for runners: GPS runs with a calorie estimate from distance and body weight, plus Indian food in roti and katori sizes. One app, no ads.',
  keywords: [
    'calorie tracker for runners',
    'running and diet app',
    'nutrition app for runners India',
    'how much to eat for running',
    'calories burned running 5 km',
    'what to eat before a long run',
    'what to eat after running Indian food',
    'diet tracker for runners',
    'food log for runners',
    'runner diet app free',
    'pre run snack Indian',
  ],
});

/** RepUp's run estimate: 1 kcal per kg per km (src/lib/run/core.ts). */
const BURN: [string, number][] = [
  ['3 km', 3],
  ['5 km', 5],
  ['10 km', 10],
  ['Half marathon (21.1 km)', 21.097],
];
const WEIGHTS = [55, 65, 75];
const kcal = (kg: number, km: number) => Math.round(kg * km).toLocaleString('en-IN');

const FAQS: Faq[] = [
  {
    q: 'How many calories do I burn running 5 km?',
    a: 'Roughly 1 kcal per kg of body weight per km. That is about 275 kcal at 55 kg, 325 kcal at 65 kg and 375 kcal at 75 kg. Pace, hills and heat change the real number, so treat it as an estimate.',
  },
  {
    q: 'Should I eat back the calories I burn running?',
    a: 'Not one for one. Your daily target in RepUp is set from your activity level, so if you pick the level that matches your weekly running, your runs are already counted. RepUp keeps the run estimate and the food target separate, and your weekly weight trend tells you if the target is right.',
  },
  {
    q: 'What should I eat before a long run?',
    a: 'Something mostly carbs and low in fat and fibre. A banana (89 kcal) 30 to 60 minutes before, or a plate of poha (306 kcal) or a few idli 2 to 3 hours before. Try any new food on a training run first, never on race day.',
  },
  {
    q: 'What should a runner eat after a run?',
    a: 'A normal meal with protein and carbs: 2 boiled eggs (12.6 g protein), a katori of dal with 2 roti (about 16 g), or a scoop of whey (23.4 g). RepUp shows protein and carbs left for the day, so you can see what the next meal needs.',
  },
  {
    q: 'Does RepUp work with a smartwatch or heart rate strap?',
    a: 'No. There is no Apple Watch or Wear OS app and no heart rate. Runs are tracked with your phone’s GPS while RepUp is open with the screen on, and calories are worked out from distance and body weight.',
  },
  {
    q: 'Is the running and diet app free?',
    a: 'Yes. Running mode and food mode come in the same free account, with no ads and no paid tier. It works on Android, on iPhone (added to the home screen from the browser) and on a laptop.',
  },
];

const STEPS = [
  {
    title: 'Set your food target once',
    body: 'In food mode, enter age, height, weight and activity. Running 3 to 5 days a week fits “Moderate”. Or type your own calories and macro split.',
  },
  {
    title: 'Run with RepUp open',
    body: 'Switch to running mode and tap Start. Keep the screen on, phone in hand or in an armband, so GPS keeps counting.',
  },
  {
    title: 'Log the meal after',
    body: 'Switch to food mode. Search the food, scan the packet or take a photo of the plate. Protein and carbs left update straight away.',
  },
  {
    title: 'Check the week, not the day',
    body: 'Weekly km and longest run in running progress. Average calories and body weight in food progress.',
  },
];

const FUEL = [
  { tag: 'Before', title: '1 banana', body: '89 kcal and 23 g carbs, almost no fat. Sits well 30 to 60 minutes before an easy run.' },
  { tag: 'Before', title: '2 idli', body: '116 kcal and 24 g carbs. Light and low in fat. Skip the extra chutney before a run.' },
  { tag: 'Before', title: '1 plate poha', body: '306 kcal and 50 g carbs. A proper meal 2 to 3 hours before a run longer than an hour.' },
  { tag: 'Before', title: 'Bread + peanut butter', body: '1 slice (66 kcal) and 1 tbsp peanut butter (94 kcal): 160 kcal. Easy at 5 am.' },
  { tag: 'After', title: '2 boiled eggs', body: '156 kcal and 12.6 g protein. Boil a few the night before a long run.' },
  { tag: 'After', title: 'Dal + 2 roti', body: '1 katori dal (135 kcal) and 2 roti (212 kcal): 347 kcal, about 16 g protein.' },
  { tag: 'After', title: 'Toned milk + banana', body: '1 glass (145 kcal) and a banana (89): 234 kcal, 9 g protein and 35 g carbs.' },
  { tag: 'After', title: '1 scoop whey', body: '117 kcal and 23.4 g protein. Not needed, just quick if a meal is hours away.' },
];

export default function CalorieTrackerForRunnersPage() {
  return (
    <LandingShell
      path={PATH}
      accent="teal"
      jsonLd={[
        appLd('Free running and calorie tracker: GPS runs with a calorie estimate from distance and body weight, and a food diary with Indian servings, protein, carbs and fat.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Calorie tracker for runners'),
        howToLd('How to track runs and calories together in RepUp', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Running + food · one free app"
        title={
          <>
            A calorie tracker for runners that <Hl>also records the run.</Hl>
          </>
        }
        intro="RepUp tracks your run with GPS and gives a ~ calorie estimate from distance and your body weight. Then switch to food mode and log the poha, eggs or dal-chawal that came after, in roti and katori sizes."
        cta="Start free"
        secondary={{ href: '#burn', label: 'Calories per km' }}
        bullets={['GPS km, pace and splits', 'About 1,000 foods built in', 'No ads, no paid tier']}
        mock={<PhoneMock screen="run-summary" />}
      />

      <ShortAnswer label="How should a runner track calories?">
        Keep runs and meals in one place. A run burns roughly 1 kcal per kg of body weight per km, so 5 km at 65 kg is about 325 kcal.
        Log your meals against a daily target set for your activity level, then judge it by your weekly average and your weight, not by one
        day.
      </ShortAnswer>

      <Section
        id="burn"
        tone="dark"
        kicker="The run side"
        title="How many calories does running burn per km?"
        intro="RepUp uses a common rule of thumb: about 1 kcal for every kg you weigh, for every km you run (half that for a walk). It takes your latest logged body weight, or 70 kg if you haven’t logged one."
      >
        <DataTable
          head={['Run', '55 kg', '65 kg', '75 kg']}
          highlight={2}
          rows={BURN.map(([label, km]) => [label, ...WEIGHTS.map((w) => `~${kcal(w, km)} kcal`)])}
          caption="Estimates from RepUp’s formula: kcal ≈ body weight (kg) × distance (km). Pace, hills and heat change the real number."
        />
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">
          In food terms: 3 km at 65 kg (~195 kcal) is close to 2 roti (212 kcal). 10 km (~650 kcal) is about a plate of chicken biryani
          (570 kcal) with a glass of chaas (60 kcal). That is why a long run feels like it earns a feast, and why the feast can cancel it.
        </p>
      </Section>

      <Split
        reverse
        kicker="The food side"
        title="Then switch to food mode. Same account."
        mock={<PhoneMock screen="food" theme="light" />}
      >
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[
            ['Indian servings', 'Roti, katori, piece and glass. About 1,000 foods built in, searchable as dahi, anda or kela.'],
            ['Photo or barcode', 'A photo of the plate for a quick estimate, or scan the barcode on a packet.'],
            ['Carbs and protein, not just kcal', 'See protein, carbs and fat for the day next to the calorie total.'],
            ['Water in glasses', '250 ml a glass, with a reminder if you want one. Handy in a Chennai or Delhi summer.'],
            ['A target that fits training', 'Mifflin–St Jeor with your activity level, or type your own calories and macro %.'],
            ['Same breakfast as yesterday', 'Eat the same thing before every run? Copy yesterday’s meal in one tap.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
      </Split>

      <Section
        kicker="Fuel"
        title="What to eat before a long run, and after"
        intro="General sports-nutrition basics, not a plan made for you. Every number is from RepUp’s food list."
      >
        <Cards cols={4} items={FUEL} />
        <Prose className="mt-10">
          <p>
            <b>Before:</b> carbs are the fuel for long and hard runs. Keep fat, fibre and heavy masala low in the meal just before, so your
            stomach stays calm. An easy 30-minute run after a normal dinner the night before usually needs nothing special.
          </p>
          <p>
            <b>After:</b> eat a real meal with protein and carbs within a couple of hours. Indian food does this well already: dal-roti,
            curd rice, eggs with toast, paneer with rice. If you lift too, check your daily number on the{' '}
            <A href="/protein-calculator">protein calculator</A>.
          </p>
          <p>
            Losing weight is a different question from fuelling a race. If that is your goal, read{' '}
            <A href="/running-for-weight-loss">running for weight loss</A> first: food decides most of it.
          </p>
        </Prose>
      </Section>

      <Section tone="white" kicker="A runner’s day" title="How to track running and food together">
        <Steps cols={4} steps={STEPS} />
        <div className="mt-8 max-w-2xl">
          <Callout title="Run calories aren’t added to your food target">
            RepUp shows the run estimate on the run, and keeps your food target steady. Your activity level already counts the training. If
            your weight drops faster than you planned over 2 to 3 weeks, raise the target a little.
          </Callout>
        </div>
      </Section>

      <Section width="narrow" kicker="Honest limits" title="What RepUp can’t do for runners">
        <Prose>
          <ul>
            <li>
              <b>No heart rate, no watch app.</b> Calories come from distance and body weight only, so a hilly 5 km and a flat 5 km look the
              same.
            </li>
            <li>
              <b>The screen has to stay on.</b> RepUp is a web app. Lock the phone or switch apps and GPS pauses; the gap is joined with a
              straight line. Use the lock button and keep the phone in hand or an armband.
            </li>
            <li>
              <b>No meal plans.</b> RepUp counts what you eat. It doesn’t plan your carb-loading, and it isn’t for medical diets.
            </li>
            <li>
              <b>Home food is an estimate.</b> Dishes are marked ~ because oil and recipes vary from kitchen to kitchen.
            </li>
          </ul>
          <p>
            Want the run features in detail? See the <A href="/running-tracker-app">running tracker app</A>. Walking days instead? Try the{' '}
            <A href="/calories-burned-walking-calculator">calories burned walking calculator</A>.
          </p>
        </Prose>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Run it. Eat it. Log both." body="Free running and food tracking in one account. No ads." cta="Start free" />
    </LandingShell>
  );
}
