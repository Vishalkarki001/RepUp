import { ArrowUp, Mic } from 'lucide-react';
import { cn } from 'cn';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Steps } from '@/components/site/kit';

/**
 * AI gym coach ("Ask Coach") page.
 * Look: the dark brand hero with a drawn Coach chat, a short answer, what
 * Coach reads as a plain table, example chats (clearly marked as examples
 * with made-up numbers), how to use it, what it won't do, FAQ.
 * Every fact here is the app's real behaviour (src/lib/coach.ts COACH_SYSTEM,
 * COACH_DAILY; src/lib/coach-server.ts; src/components/CoachSheet.tsx;
 * src/hooks/use-dictation.ts); keep them in step. Don't name the AI model.
 * Main keywords: ai gym coach app, ai fitness coach free, ai personal trainer app,
 * gym coach app india, ai gym trainer hindi.
 */

const PATH = '/ai-gym-coach-app';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Free AI Gym Coach App: Ask in English, Hindi or Hinglish',
  description:
    'RepUp’s free AI gym coach reads your own workouts, runs and food, then tells you what to do today in English, Hindi or Hinglish. No ads, no subscription.',
  keywords: [
    'ai gym coach app',
    'ai fitness coach free',
    'ai personal trainer app',
    'gym coach app india',
    'ai gym trainer hindi',
    'ai fitness coach hindi',
    'ai workout coach',
    'free ai personal trainer',
    'ai diet coach indian food',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is RepUp’s AI gym coach free?',
    a: 'Yes. Ask Coach is part of RepUp, which is free with no ads and no subscription. You can ask 20 questions a day. You need a free RepUp account, because Coach reads the workouts, runs and food saved to your account.',
  },
  {
    q: 'How does the coach know what I did?',
    a: 'With every question, Coach gets your own RepUp data: a summary of the last 4 weeks (workouts, runs, food, body weight and targets), your weekly plan, and the last 7 days day by day (every set, each run, each meal and your water). So “what did I do yesterday?” gets your real exercises and numbers. If something isn’t logged, it says so instead of guessing.',
  },
  {
    q: 'Is there an AI gym trainer in Hindi?',
    a: 'Yes. Coach replies in the language you write in: English, Hindi (Devanagari) or Hinglish. You can also tap the mic and speak your question. Voice typing works in Chrome, Edge and Safari; it listens in Hindi when your phone’s language is Hindi, otherwise in Indian English.',
  },
  {
    q: 'Can an AI personal trainer app replace a real trainer?',
    a: 'Not fully. Coach is good at the planning side: what to do today, when to add weight, how much protein to eat, why a lift is stuck. It can’t watch your form or check an injury. For technique, ask a trainer at your gym; for pain, see a doctor or physiotherapist.',
  },
  {
    q: 'Is the advice safe?',
    a: 'Coach is not a doctor. For pain, injury, pregnancy or a medical condition (diabetes, BP, thyroid, PCOS and so on) it gives only general safe advice and tells you to see a doctor or physio. It never suggests steroids, SARMs, fat burners or eating under about 1,200 kcal a day, and mentions supplements (whey, creatine, vitamin D) only as optional.',
  },
  {
    q: 'Who can see my chats and data?',
    a: 'Only you. Coach reads only your own data, never anyone else’s, and your name isn’t sent with your question. Chats are saved so you can reopen them from History, and you can delete a chat at any time. Details are in the privacy policy.',
  },
  {
    q: 'What can I ask the coach?',
    a: 'Anything about training, running and walking, food and nutrition (Indian food especially), protein, calories, water, sleep, recovery and staying consistent. It politely declines anything else, like homework, code or news.',
  },
  {
    q: 'Does the AI coach work offline?',
    a: 'Logging workouts, runs and food works offline in RepUp. Coach itself needs the internet, and it reads what has been saved to your account, so anything you logged offline is included once your phone is back online and syncs.',
  },
];

const HOW = [
  {
    name: 'Make a free account',
    text: 'Sign up in RepUp and log as usual: workouts, runs, walks and food. Coach reads what is saved to your account.',
  },
  {
    name: 'Tap Ask Coach',
    text: 'Tap the Coach button at the top of the app, or Ask Coach in the menu. A new chat opens, with a few starter questions.',
  },
  {
    name: 'Type or speak your question',
    text: 'Write in English, Hindi or Hinglish, or tap the mic and speak. Coach answers in a few sentences, with your numbers.',
  },
  {
    name: 'Come back to it',
    text: 'Chats are saved. Open History to carry on an old chat, or tap New chat to start over.',
  },
];

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd(
          'Free gym, running and calorie tracker with an AI coach (Ask Coach) that answers fitness and food questions using your own logged data, in English, Hindi or Hinglish.',
        ),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'AI gym coach app'),
        howToLd('How to use RepUp’s AI gym coach', HOW),
      ]}
    >
      <Hero
        kicker="Ask Coach · Free AI fitness coach in RepUp"
        title={
          <>
            Free AI gym coach app that answers with <Hl>your real numbers</Hl>
          </>
        }
        intro="Ask “what should I do today?” and Coach looks at your own workouts, runs and meals first. Short, practical answers in English, Hindi or Hinglish, made for gym-goers in India."
        cta="Start free"
        secondary={{ href: '#examples', label: 'See example chats' }}
        bullets={['Free, no ads', 'English, Hindi, Hinglish', 'Voice typing', 'Only your data']}
        mock={<CoachPhone />}
      />

      <ShortAnswer label="What is RepUp’s AI gym coach?">
        <b>Ask Coach</b> is a free AI fitness coach inside RepUp. With each question it reads your own last 4 weeks of workouts, runs and food,
        your weekly plan and your last 7 days in detail, then replies in <b>2 to 6 sentences</b> in your language. You get <b>20 questions a day</b>{' '}
        with a free account.
      </ShortAnswer>

      <Section
        tone="white"
        kicker="Personal, not generic"
        title="What Coach reads before it answers"
        intro="Only your own RepUp data, sent fresh with every question. If a number isn’t logged, Coach says so instead of making one up."
      >
        <DataTable
          head={['Your data', 'What Coach sees']}
          rows={[
            ['Gym workouts', 'Every set (kg × reps) of the last 7 days, and your best set on each exercise for each of the last 4 weeks'],
            ['Runs and walks', 'Distance, time, pace and steps of each one; total km, longest run and best pace over 4 weeks'],
            ['Food', 'What you ate in each meal, with calories, protein, carbs and fat for the last 7 days, and your daily target'],
            ['Water', 'Glasses a day for the last 7 days'],
            ['Body weight', 'Your latest weight and where you were about 4 weeks ago'],
            ['Weekly plan', 'Which workout is on which day, and what today’s plan is'],
          ]}
          minWidth={480}
        />
      </Section>

      <Section
        id="examples"
        kicker="Examples"
        title="What a chat with Coach looks like"
        intro="These are examples written for a made-up person, to show the style. Your answers use your own data."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <ChatExample
            note="English · uses the last 7 days"
            msgs={[
              { me: true, text: 'What did I do yesterday?' },
              {
                me: false,
                text: 'Yesterday (Monday) was Push: Bench Press 60×8, 60×8, 57.5×8 and Shoulder Press 25×10 for 3 sets. Food was 1,640 kcal with 62 g protein, well under your 110 g target. Today, add 200 g curd and 2 eggs to close the gap.',
              },
            ]}
          />
          <ChatExample
            note="Hinglish · finds a stuck lift"
            msgs={[
              { me: true, text: 'Mera bench press atak gaya hai, kya karun?' },
              {
                me: false,
                text: 'Aapka Bench Press 3 hafte se 60×8 pe hai. Is hafte 57.5 kg × 10 ke 3 sets karo, phir agle hafte 60 kg × 10 try karo. Protein bhi kam hai (7 din ka average 64 g), toh roz 1 katori chana ya 100 g paneer add karo.',
              },
            ]}
          />
          <ChatExample
            note="Hindi · uses your weekly plan"
            lang="hi"
            msgs={[
              { me: true, text: 'आज मुझे क्या करना चाहिए?' },
              {
                me: false,
                text: 'आज आपके प्लान में Legs है: Squat 3×8 और Leg Press 3×10. कल आपने 4 km दौड़ लगाई थी, इसलिए Squat में पिछली बार वाला 50 kg ही रखें. वर्कआउट के बाद दाल, रोटी और एक कटोरी दही लें.',
              },
            ]}
          />
          <ChatExample
            note="Honest when it isn’t logged"
            msgs={[
              { me: true, text: 'How much water did I drink this week?' },
              {
                me: false,
                text: 'I can’t see any water logged in the last 7 days, so I don’t know. About 8 glasses (2 litres) a day is a good start, more on hot days and gym days. Tap + on the Water row in your food diary after each glass, and next time I can tell you.',
              },
            ]}
          />
        </div>
      </Section>

      <Section tone="white" kicker="Takes a minute" title="How to use the AI coach">
        <Steps cols={2} steps={HOW.map((s) => ({ title: s.name, body: s.text }))} />
        <p className="mt-6 text-[#525252]">
          The more you log, the better the answers. Start with the <A href="/workout-log">workout log</A> and the{' '}
          <A href="/calorie-counter-app">calorie counter</A>; in Hindi, see the <A href="/gym-workout-tracker-hindi">Hindi gym tracker guide</A>.
        </p>
      </Section>

      <Section kicker="Safe by design" title="What Coach won’t do" intro="It is a helpful AI coach, not a doctor. These rules are built in.">
        <Cards
          items={[
            { title: 'Not a doctor', body: 'For pain, injury, pregnancy or a medical condition it gives general safe advice and tells you to see a doctor or physio.' },
            { title: 'No steroids or fat burners', body: 'It never suggests steroids, SARMs, fat burners or extreme diets.' },
            { title: 'No crash diets', body: 'It never suggests eating under about 1,200 kcal a day.' },
            { title: 'Supplements: basics only', body: 'Whey, creatine and vitamin D, and only as optional. Food first: dal, paneer, eggs, curd, chana.' },
            { title: 'No made-up numbers', body: 'It quotes only what you logged. If something is missing, it says so.' },
            { title: 'Fitness only', body: 'Homework, code, news or politics get a polite “I can only help with fitness and food”.' },
          ]}
        />
        <div className="mt-8">
          <Callout tone="note" title="Your data stays yours">
            Coach reads only your own RepUp data, never anyone else’s, and your name isn’t sent with the question. Only you see your chats, and you can
            delete one any time. Read the <A href="/privacy">privacy policy</A>.
          </Callout>
        </div>
      </Section>

      <Section tone="white" kicker="At a glance" title="Ask Coach in short" width="narrow">
        <DataTable
          head={['', 'Ask Coach']}
          highlight={1}
          rows={[
            ['Price', 'Free, no ads, no subscription'],
            ['Questions', '20 a day, per person'],
            ['Languages', 'English, Hindi, Hinglish'],
            ['Voice', 'Tap the mic and speak (Chrome, Edge, Safari)'],
            ['Account', 'Free account needed (it reads your synced data)'],
            ['Internet', 'Needed for Coach; logging works offline'],
          ]}
          minWidth={360}
        />
      </Section>

      <FaqSection faqs={FAQS} title="AI coach questions" />
      <CtaBand
        title="Ask your first question today."
        body="Free, no ads. Log a workout or a meal, then ask Coach what to do next."
        cta="Start free"
      />
    </LandingShell>
  );
}

type Msg = { me: boolean; text: string };

/** One example chat on a white card, marked "Example". */
function ChatExample({ note, msgs, lang }: { note: string; msgs: Msg[]; lang?: string }) {
  return (
    <figure className="flex flex-col gap-3 rounded-2xl border border-[#e5e5e5] bg-white p-5">
      <figcaption className="flex flex-wrap items-center gap-2 text-sm text-[#525252]">
        <span className="rounded-full bg-[#00c853]/10 px-2.5 py-0.5 text-xs font-semibold text-[#047a3a]">Example</span>
        {note}
      </figcaption>
      <div lang={lang} className="flex flex-col gap-2.5">
        {msgs.map((m) => (
          <div key={m.text} className={cn('flex', m.me ? 'justify-end' : 'justify-start')}>
            <p
              className={cn(
                'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed',
                m.me ? 'rounded-br-md bg-[#00c853] text-[#04140a]' : 'rounded-bl-md bg-[#f5f5f5] text-[#262626]',
              )}
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** A drawn phone with an example Ask Coach chat (same frame and dark colours as PhoneMock). */
function CoachPhone() {
  const msgs: Msg[] = [
    { me: true, text: 'What did I do yesterday?' },
    {
      me: false,
      text: 'Push day: Bench Press 60×8, 60×8, 57.5×8 and Shoulder Press 25×10 for 3 sets. Protein was 62 g, under your 110 g target.',
    },
    { me: true, text: 'Aaj kya karun?' },
    { me: false, text: 'Aaj plan mein Pull hai. Lat Pulldown pichli baar 45 kg × 10 tha, aaj 47.5 kg try karo.' },
  ];
  return (
    <figure
      role="img"
      aria-label="Example RepUp Ask Coach chat: asked what they did yesterday, Coach lists the bench press and shoulder press sets and says protein was under target; asked in Hinglish what to do today, Coach suggests the planned pull workout with a little more weight"
      className="relative mx-auto w-[280px] shrink-0 rounded-[2.6rem] border-[9px] border-[#0a0a0a] bg-[#0a0a0a] shadow-2xl shadow-black/40 select-none"
    >
      <div className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0a0a0a]" />
      <div className="flex h-[560px] flex-col gap-3 overflow-hidden rounded-[2rem] bg-[#121212] px-3.5 pt-9 pb-4 text-left font-sans text-[#ededed]" aria-hidden>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold tracking-tight">Ask Coach</p>
          <span className="rounded-full bg-[#1ff27a]/15 px-2 py-0.5 text-[10px] font-semibold text-[#4dff99]">Example</span>
        </div>
        <div className="flex flex-1 flex-col gap-2.5">
          {msgs.map((m) => (
            <div key={m.text} className={cn('flex', m.me ? 'justify-end' : 'justify-start')}>
              <p
                className={cn(
                  'max-w-[85%] rounded-2xl px-3 py-2 text-[11.5px] leading-snug',
                  m.me ? 'rounded-br-md bg-[#1ff27a] text-[#04140a]' : 'rounded-bl-md bg-[#232323] text-[#ededed]',
                )}
              >
                {m.text}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-[#363636] bg-[#1a1a1a] py-2 pr-2 pl-3">
          <span className="flex-1 text-[11px] text-[#a1a1a1]">Ask about training, running or food</span>
          <Mic className="size-4 text-[#a1a1a1]" />
          <span className="flex size-7 items-center justify-center rounded-full bg-[#1ff27a] text-[#04140a]">
            <ArrowUp className="size-4" />
          </span>
        </div>
        <p className="text-center text-[9px] text-[#a1a1a1]">18 of 20 questions left today · General fitness advice, not medical advice</p>
      </div>
    </figure>
  );
}
