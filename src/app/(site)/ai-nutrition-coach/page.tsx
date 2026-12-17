import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /ai-nutrition-coach: Ask Coach, seen from the food side. Every claim follows
 * src/lib/coach.ts (COACH_SYSTEM, COACH_DAILY = 20, what coachContext sends) and the
 * food-mode starter questions in src/components/CoachSheet.tsx. No made-up answers:
 * the page shows questions and what Coach reads, not invented replies.
 * Main keywords: AI nutritionist app, AI diet coach India, ask AI about my diet,
 * AI dietician free. (/ai-gym-coach-app owns the training side.)
 */

const PATH = '/ai-nutrition-coach';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'AI Nutrition Coach: Ask About Your Own Meals in Hindi | RepUp',
  description:
    'Ask RepUp’s free AI nutrition coach about the food you really logged, in Hindi or English: protein, calories, snacks. 20 questions a day, general advice only.',
  keywords: [
    'AI nutritionist app',
    'AI diet coach India',
    'ask AI about my diet',
    'AI dietician free',
    'AI nutrition coach',
    'AI nutritionist for Indian food',
    'AI diet assistant Hindi',
    'AI se diet puchho',
    'AI food coach app free',
    'AI protein advice app',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is there a free AI nutritionist app?',
    a: 'RepUp’s Ask Coach is free, with no ads and no subscription, and answers food and nutrition questions using the meals you logged. Each person can ask 20 questions a day. It gives general advice and isn’t a replacement for a dietician.',
  },
  {
    q: 'Can I ask the AI diet coach in Hindi?',
    a: 'Yes. Coach replies in the language you write in: Hindi (Devanagari), English or Hinglish. You can also tap the mic and speak your question in Chrome, Edge or Safari.',
  },
  {
    q: 'How does the AI know what I ate?',
    a: 'With each question it gets your own RepUp data: each meal’s foods and amounts for the last 7 days, daily calories, protein, carbs and fat, your target, water, body weight, workouts and runs. If something isn’t logged, it says so instead of guessing.',
  },
  {
    q: 'Can an AI dietician make me a diet chart?',
    a: 'Not a full chart. Coach answers in 2 to 6 sentences or a few short points, and suggests common Indian foods like dal, paneer, eggs, curd and chana. RepUp doesn’t make meal plans; you eat your own food and log it.',
  },
  {
    q: 'Is it safe for diabetes, thyroid or PCOS?',
    a: 'Coach is not a doctor. For a medical condition, pregnancy or medicines it gives only general advice and tells you to see a doctor. It never suggests eating under about 1,200 kcal a day, fat burners or extreme diets.',
  },
  {
    q: 'Can the AI count calories from a photo?',
    a: 'That is a separate tool. In Add food, tap the camera and RepUp lists each food on the plate with grams and calories, up to 10 photos a day. Ask Coach then sees those foods once you add them to a meal.',
  },
];

const STEPS = [
  { title: 'Log a few days of food', body: 'Search, scan or photograph your meals for 2–3 days. The more you log, the more Coach has to work with.' },
  { title: 'Open Ask Coach', body: 'Tap the Coach button at the top of the app, or Ask Coach in the account menu.' },
  { title: 'Ask in your own words', body: 'Type or speak in Hindi, English or Hinglish. Chats are saved in History, and you can delete one any time.' },
];

export default function AiNutritionCoachPage() {
  return (
    <LandingShell
      path={PATH}
      accent="violet"
      jsonLd={[
        appLd('Free calorie counter with an AI nutrition coach that answers food questions in Hindi or English using your own logged meals, protein and calorie target.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'AI nutrition coach'),
        howToLd('How to ask RepUp’s AI nutrition coach about your diet', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Ask Coach · food questions · Hindi or English"
        title={
          <>
            An AI nutrition coach that has <Hl>seen what you ate</Hl>
          </>
        }
        intro="Most AI diet answers are generic because the AI knows nothing about your plate. RepUp’s Coach reads the meals you logged this week, your protein and calorie target, then answers in Hindi or English."
        cta="Start free"
        secondary={{ href: '#questions', label: 'Questions to ask' }}
        bullets={['Free, 20 questions a day', 'Uses your logged meals', 'Not medical advice']}
        mock={<QuestionStack />}
      />

      <ShortAnswer label="Can an AI be your nutritionist?">
        Partly. RepUp’s Ask Coach is a free AI that answers food questions in Hindi or English using your own logs: the last 7 days of meals,
        with calories, protein, carbs and fat, plus your target. General advice, 20 questions a day. It doesn’t replace a dietician, and for a
        medical condition it tells you to see a doctor.
      </ShortAnswer>

      <Section
        tone="white"
        kicker="Your data, not a stranger’s"
        title="What the AI diet coach reads before it answers"
        intro="Sent fresh with every question. Only your own RepUp data, and your name isn’t sent with it."
      >
        <DataTable
          head={['Your data', 'How far back', 'So you can ask']}
          rows={[
            ['Each meal’s foods and amounts', 'Last 7 days, day by day', '“What did I eat on Monday night?”'],
            ['Calories, protein, carbs, fat', 'Each of the last 7 days, and the average', '“Am I eating enough protein?”'],
            ['Your daily target and goal', 'Current (lose fat, maintain, build muscle)', '“Is my calorie target right?”'],
            ['Water', 'Glasses on each of the last 7 days', '“Am I drinking enough water?”'],
            ['Body weight', 'Latest, and about 4 weeks ago', '“Why isn’t my weight moving?”'],
            ['Workouts and runs', 'Last 7 days in detail, 4-week summary', '“What should I eat after leg day?”'],
          ]}
          minWidth={620}
        />
      </Section>

      <Section
        id="questions"
        tone="dark"
        kicker="Questions to ask"
        title="Ask AI about your diet the way you’d ask a friend"
        intro="The first three are the starter questions RepUp shows in Food mode. The rest are the kind of thing people type at 10 pm."
      >
        <Cards
          items={[
            { tag: 'Starter', title: 'How do I get enough protein as a vegetarian?', body: 'Coach checks your protein against your target and suggests foods like dal, paneer, curd, chana or soya.' },
            { tag: 'Starter', title: 'Is my calorie target right?', body: 'It looks at your goal, your target and what your weight did over about 4 weeks.' },
            { tag: 'Starter', title: 'Healthy Indian snacks for fat loss?', body: 'Ideas with common Indian foods, sized to what today’s target still leaves you.' },
            { tag: 'Hinglish', title: 'Raat ko bhook lagti hai, kya khaun?', body: 'It answers in Hinglish, using what your dinners have looked like this week.' },
            { tag: 'हिंदी', title: 'इस हफ़्ते मेरा प्रोटीन कितना रहा?', body: 'Replies in Hindi with your own numbers from the last 7 days, or says what isn’t logged.' },
            { tag: 'English', title: 'Did I eat enough on my gym days this week?', body: 'It lines up each day’s workout with that day’s calories and protein.' },
          ]}
        />
      </Section>

      <Split
        reverse
        kicker="Two AI tools for food"
        title="One counts your plate. The other answers your questions."
        mock={<PhoneMock screen="food-photo" theme="light" />}
      >
        <DataTable
          head={['', 'Food photo', 'Ask Coach']}
          rows={[
            ['What it does', 'Lists each food with grams and calories', 'Answers questions with your numbers'],
            ['Daily limit', '10 photos a day', '20 questions a day'],
            ['Saved?', 'Photo never saved', 'Chats saved, delete any time'],
            ['Needs internet', 'Yes', 'Yes'],
          ]}
          minWidth={420}
        />
        <p className="mt-6 text-[#525252]">
          Snap the plate with the <A href="/food-photo-calorie-counter">food photo calorie counter</A>, add it to a meal, then ask Coach what to
          eat for the rest of the day. For training questions, see the <A href="/ai-gym-coach-app">AI gym coach</A> page.
        </p>
      </Split>

      <Section kicker="Where it stops" title="What an AI nutritionist app can’t do" intro="These rules are built into Coach. They’re there on purpose.">
        <Cards
          cols={3}
          items={[
            { tag: 'Limit', title: 'Not a dietician', body: 'It gives general advice. For a personal plan, especially with a health condition, see a qualified dietician.' },
            { tag: 'Limit', title: 'Not a doctor', body: 'For a medical condition, pregnancy or medicines it keeps to general advice and tells you to see a doctor.' },
            { tag: 'Limit', title: 'No crash diets', body: 'It never suggests eating under about 1,200 kcal a day, fat burners or extreme diets.' },
            { tag: 'Limit', title: 'Supplements: basics only', body: 'Whey, creatine and vitamin D, and only as optional. Food first.' },
            { tag: 'Limit', title: 'Short answers', body: 'Two to six sentences or a few points. No full diet charts or meal plans.' },
            { tag: 'Limit', title: 'Only what you logged', body: 'It quotes your numbers, never invents them. A meal you didn’t log, it can’t see.' },
          ]}
        />
      </Section>

      <Section tone="white" title="How to ask the AI nutrition coach" width="narrow">
        <Steps cols={3} steps={STEPS} />
        <div className="mt-8">
          <Callout title="Better questions, better answers">
            Log honestly for a few days, including chai and snacks, and set a target first with the <A href="/calorie-calculator">calorie
            calculator</A> or in Food mode. Want to check your protein sources too? Read{' '}
            <A href="/blog/protein-per-100-calories-indian-foods">protein per 100 calories in Indian foods</A>.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} title="AI nutrition coach questions" />
      <CtaBand title="Log a meal, then ask about it." body="Free, no ads. 20 questions a day in Hindi or English." cta="Start free" />
    </LandingShell>
  );
}

/** Hero visual: question bubbles only (no invented answers), plus the real limits. */
function QuestionStack() {
  const qs: { text: string; lang?: string }[] = [
    { text: 'Is my calorie target right?' },
    { text: 'Aaj protein kam hai, dinner mein kya add karun?' },
    { text: 'कल रात मैंने क्या खाया था?', lang: 'hi' },
  ];
  return (
    <figure
      role="img"
      aria-label="Three example questions for RepUp’s Ask Coach in English, Hinglish and Hindi, with a note that Coach reads your last 7 days of meals"
      className="w-full max-w-sm rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
    >
      <div aria-hidden className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-white">Ask Coach</p>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/80">Example questions</span>
        </div>
        {qs.map((q) => (
          <p key={q.text} lang={q.lang} className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[#1ff27a] px-3.5 py-2.5 text-[15px] leading-snug text-[#04140a]">
            {q.text}
          </p>
        ))}
        <div className="mt-1 rounded-2xl bg-white/10 px-3.5 py-3 text-sm leading-relaxed text-white/80">
          Coach reads first: your meals for the last 7 days, your calorie and protein target, water and weight.
        </div>
        <p className="text-center text-[11px] text-white/50">20 questions a day · general advice, not medical advice</p>
      </div>
    </figure>
  );
}
