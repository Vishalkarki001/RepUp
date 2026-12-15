import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Steps } from '@/components/site/kit';

/**
 * Workout reminder app page (push reminders).
 * Look: the dark brand hero with a drawn lock screen of real RepUp
 * notifications, then an example day as a timeline, the reminder types as a
 * table, how to turn them on (with the iPhone Home Screen note) and FAQs.
 * Every time, default and notification text here is the app's real one
 * (src/lib/reminders.ts DEFAULT_PREFS / WATER_TIMES / reminderMessage, the
 * "already done" checks in src/lib/push/server.ts, src/components/RemindersSheet.tsx);
 * keep them in step.
 * Main keywords: workout reminder app, gym reminder app, water reminder app,
 * fitness reminder notifications, reminder to go to gym.
 */

const PATH = '/workout-reminder-app';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Workout Reminder App: Free Gym, Water and Meal Reminders',
  description:
    'RepUp is a free workout reminder app: gym and run days, water, lunch, dinner and weigh-in nudges on your phone, only if you haven’t done it yet. No ads.',
  keywords: [
    'workout reminder app',
    'gym reminder app',
    'water reminder app',
    'fitness reminder notifications',
    'reminder to go to gym',
    'workout notification app free',
    'drink water reminder',
    'meal log reminder',
    'gym reminder app India',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is there a free app that reminds me to go to the gym?',
    a: 'Yes. RepUp is free, with no ads and no subscription. Turn on “Workout days” in Reminders, pick your days and a time, and you get a notification with today’s plan, for example “Push day today 💪”.',
  },
  {
    q: 'Will I still get a reminder if I already trained?',
    a: 'No. Every reminder is checked first. If you already started a workout today, the workout reminder is skipped. The same goes for a run you already did, a lunch or dinner you already logged, a weigh-in you already saved, and water once you reach 8 glasses.',
  },
  {
    q: 'Do reminders work when RepUp is closed?',
    a: 'Yes. They are push notifications, so they arrive with RepUp closed. On Android use Chrome; on a computer use a browser that supports notifications. On iPhone, add RepUp to your Home Screen first and turn reminders on from there.',
  },
  {
    q: 'How do I get reminders on iPhone?',
    a: 'iPhone only allows web app notifications once the app is on your Home Screen. Open RepUp in Safari, tap Share, then Add to Home Screen. Open RepUp from the new icon, then go to Reminders and turn one on.',
  },
  {
    q: 'Does RepUp have a water reminder?',
    a: 'Yes. Turn on “Drink water” and RepUp nudges you at 11 am, 3 pm and 7 pm, showing how many of your 8 glasses (250 ml each) you have had. Once you reach 8, the rest of the day’s nudges are skipped.',
  },
  {
    q: 'What time zone are reminders in?',
    a: 'Your own. RepUp saves the time zone your phone or computer is set to, so 6 pm means 6 pm where you are.',
  },
  {
    q: 'I blocked notifications. How do I allow them again?',
    a: 'Android: tap the lock icon next to the address (or long-press the RepUp icon, then App info), then Notifications, then Allow. iPhone: Settings, then Notifications, then RepUp. Then open Reminders in RepUp again. The app shows these steps too.',
  },
  {
    q: 'Can I turn reminders off?',
    a: 'Yes, each one has its own switch. Only the Sunday weekly report starts on; every other reminder is off until you turn it on. When you switch the last one off, RepUp stops sending to that phone.',
  },
];

const TURN_ON = [
  {
    name: 'Open Reminders',
    text: 'Log in to RepUp. On a phone, tap your profile photo at the top right, then Reminders. On a computer, open Settings, then Reminders.',
  },
  {
    name: 'Turn one on and allow notifications',
    text: 'Switch on a reminder, for example Workout days. The first time, your browser asks to allow notifications from RepUp: tap Allow.',
  },
  {
    name: 'Pick your days and time',
    text: 'Choose the days (Mon to Sun) and the time. Then tap “Send a test notification” to check it arrives.',
  },
];

/** One example day, in the order the notifications would arrive (real wording, example numbers). */
const DAY: { time: string; kind: string; title: string; body: string; skipped?: string }[] = [
  { time: '11:00', kind: 'Water', title: 'Time for a glass of water 💧', body: '3 of 8 glasses so far today.' },
  { time: '14:30', kind: 'Lunch', title: 'Lunch not logged yet 🍛', body: '1,450 kcal left today. Takes 20 seconds: tap to add it.' },
  { time: '15:00', kind: 'Water', title: 'Time for a glass of water 💧', body: '5 of 8 glasses so far today.' },
  { time: '18:00', kind: 'Workout', title: 'Push day today 💪', body: 'Bench Press, Shoulder Press, Incline Dumbbell Press +2. Beat last time!' },
  {
    time: '19:00',
    kind: 'Water',
    title: 'Time for a glass of water 💧',
    body: '',
    skipped: 'Not sent: you had already logged 8 glasses.',
  },
  { time: '21:30', kind: 'Dinner', title: 'Dinner not logged yet 🍽️', body: '320 kcal left today. Takes 20 seconds: tap to add it.' },
];

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free workout tracker with push reminders for gym and run days, water, lunch and dinner logging, a weekly weigh-in and a Sunday weekly report.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Workout reminder app'),
        howToLd('How to turn on workout reminders in RepUp', TURN_ON),
      ]}
    >
      <Hero
        kicker="RepUp · Reminders"
        title={
          <>
            A workout reminder app that <Hl>only nudges when you need it</Hl>
          </>
        }
        intro="Pick your gym days and a time. RepUp reminds you with today’s plan, and stays quiet if you’ve already trained. Water, lunch, dinner and weigh-in reminders too."
        cta="Set up reminders free"
        secondary={{ href: '#types', label: 'See all reminders' }}
        bullets={['Free, no ads', 'Works with RepUp closed', 'Your own times', 'Skipped if done']}
        mock={<LockScreen />}
      />

      <ShortAnswer label="How do RepUp’s workout reminders work?">
        In RepUp’s <b>Reminders</b>, switch on the nudges you want: <b>workout days</b>, <b>run days</b>, <b>lunch</b> and <b>dinner</b> logging,{' '}
        <b>water</b> (11 am, 3 pm, 7 pm) and a <b>weekly weigh-in</b>. They arrive as phone notifications at your time, even with RepUp closed, and
        each one is skipped if you’ve already done it that day.
      </ShortAnswer>

      <Section
        id="day"
        tone="white"
        kicker="Example day"
        title="What a day of reminders looks like"
        intro="An example Monday with workout, food and water reminders on. The wording is RepUp’s; the numbers are made up."
        width="narrow"
      >
        <DayTimeline />
      </Section>

      <Section
        id="types"
        kicker="Every reminder"
        title="Reminder types and default times"
        intro="All of them are off until you turn them on, except the Sunday report. Change any time or day to suit you."
      >
        <DataTable
          head={['Reminder', 'Default', 'You can change', 'Skipped if']}
          highlight={1}
          minWidth={640}
          rows={[
            ['💪 Workout days', 'Mon, Wed, Fri at 6:00 pm', 'Days and time', 'You already started a workout today'],
            ['🏃 Run days', 'Tue, Thu, Sat at 6:30 am', 'Days and time', 'You already ran or walked today'],
            ['🍛 Log lunch', 'Every day at 2:30 pm', 'Time', 'Lunch is already logged'],
            ['🍽️ Log dinner', 'Every day at 9:30 pm', 'Time', 'Dinner is already logged'],
            ['💧 Drink water', '11 am, 3 pm and 7 pm', 'On or off', 'You’ve had 8 glasses (250 ml each)'],
            ['⚖️ Weekly weigh-in', 'Sunday at 8:00 am', 'Day and time', 'You already logged your weight that day'],
            ['📊 Weekly report', 'Sunday at 7:00 pm (on)', 'On or off', 'Nothing was logged that week'],
          ]}
          caption="Times are in your own time zone. If you have a weekly plan, workout days start on the days that have a plan."
        />
      </Section>

      <Section tone="white" kicker="Why it helps" title="Gentle, not annoying">
        <Cards
          items={[
            {
              title: 'Your plan in the notification',
              body: 'The gym reminder names today’s workout and its first exercises, so you know what’s waiting. Tap it and RepUp opens on the workout.',
            },
            {
              title: 'Quiet when you’re done',
              body: 'Trained already? Lunch logged? Then no nudge. Reminders never nag you about something you’ve done.',
            },
            {
              title: 'Your numbers, not slogans',
              body: 'Food reminders show the calories you have left today (once you set a calorie target); water shows glasses so far; run day shows your last distance.',
            },
          ]}
        />
      </Section>

      <Section id="turn-on" kicker="Takes a minute" title="How to turn on reminders">
        <Steps steps={TURN_ON.map((s) => ({ title: s.name, body: s.text }))} />
        <div className="mt-6 flex flex-col gap-4">
          <Callout title="On iPhone: add RepUp to your Home Screen first">
            iPhone shows notifications from web apps only once they’re on the Home Screen. In Safari tap <b>Share</b>, then <b>Add to Home Screen</b>.
            Open RepUp from the new icon, then go to Reminders. RepUp shows this hint in the app too.
          </Callout>
          <Callout tone="note" title="Android and computer">
            On Android, use Chrome (installing RepUp on your Home Screen works too). On a computer, use a browser that supports notifications. If you
            blocked notifications before, the Reminders screen tells you how to allow them again.
          </Callout>
        </div>
      </Section>

      <Section tone="white" kicker="More than reminders" title="One free app for gym, running and food" width="narrow">
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            Reminders get you started; the rest of RepUp keeps you going. Log sets, reps and kg in the <A href="/workout-log">workout log</A>, track runs
            and walks with the <A href="/running-tracker-app">running tracker</A>, and log Indian meals in the{' '}
            <A href="/calorie-counter-app">calorie counter</A>.
          </p>
          <p>
            Logging works offline at the gym (see the <A href="/offline-workout-tracker">offline workout tracker</A>). Not sure how much water you
            need? Try the <A href="/water-intake-calculator">water intake calculator</A>. RepUp is free, with no ads and no subscription.
          </p>
        </div>
      </Section>

      <FaqSection faqs={FAQS} title="Reminder questions" />
      <CtaBand
        title="Pick your gym days. RepUp does the remembering."
        body="Free, no ads, no subscription. Turn on your first reminder in under a minute."
        cta="Set up reminders free"
      />
    </LandingShell>
  );
}

/** A drawn phone lock screen with two real RepUp notifications (example numbers). */
function LockScreen() {
  return (
    <div
      role="img"
      aria-label="Phone lock screen at 6:00 pm with two RepUp notifications: “Push day today 💪, Bench Press, Shoulder Press, Incline Dumbbell Press +2. Beat last time!” and “Time for a glass of water 💧, 5 of 8 glasses so far today.”"
      className="w-full max-w-[300px] rounded-[2.5rem] border border-white/15 bg-[#0b1d12] p-3 shadow-2xl shadow-black/40"
    >
      <div className="flex min-h-[460px] flex-col gap-3 rounded-[2rem] bg-gradient-to-b from-[#123322] to-[#06120b] px-4 pt-10 pb-6" aria-hidden>
        <p className="text-center text-sm text-white/60">Monday</p>
        <p className="text-center text-6xl font-semibold tracking-tight text-white tabular-nums">18:00</p>
        <div className="mt-6 flex flex-col gap-2">
          <Notification title="Push day today 💪" body="Bench Press, Shoulder Press, Incline Dumbbell Press +2. Beat last time!" when="now" />
          <Notification title="Time for a glass of water 💧" body="5 of 8 glasses so far today." when="3h ago" />
        </div>
        <p className="mt-auto text-center text-[11px] text-white/40">Example. Real notification wording.</p>
      </div>
    </div>
  );
}

function Notification({ title, body, when }: { title: string; body: string; when: string }) {
  return (
    <div className="rounded-2xl bg-white/90 p-3 text-[#0a0a0a] shadow-lg">
      <div className="flex items-center gap-2 text-[11px] text-[#525252]">
        <span className="grid size-5 place-items-center rounded-md bg-[#1ff27a] text-[10px] font-bold text-[#04140a]">R</span>
        <span className="font-medium">RepUp</span>
        <span className="ml-auto">{when}</span>
      </div>
      <p className="mt-1.5 text-sm font-semibold">{title}</p>
      <p className="text-[13px] leading-snug text-[#404040]">{body}</p>
    </div>
  );
}

/** The example day as a vertical timeline. */
function DayTimeline() {
  return (
    <figure className="flex flex-col gap-3">
      <ol className="relative flex flex-col gap-4 border-l-2 border-[#00c853]/30 pl-6">
        {DAY.map((n) => (
          <li key={n.time} className="relative">
            <span
              aria-hidden
              className={
                n.skipped
                  ? 'absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-[#a3a3a3] bg-white'
                  : 'absolute top-1.5 -left-[31px] size-3 rounded-full bg-[#00c853] ring-4 ring-[#ecfdf3]'
              }
            />
            <p className="text-sm font-semibold text-[#047a3a] tabular-nums">
              {n.time} <span className="font-normal text-[#737373]">· {n.kind}</span>
            </p>
            {n.skipped ? (
              <div className="mt-1.5 rounded-xl border border-dashed border-[#d4d4d4] bg-[#fafafa] px-4 py-3 text-[15px] text-[#737373]">
                <s>{n.title}</s>
                <p className="mt-0.5 text-sm">{n.skipped}</p>
              </div>
            ) : (
              <div className="mt-1.5 rounded-xl border border-[#e5e5e5] bg-white px-4 py-3 shadow-sm">
                <p className="font-semibold">{n.title}</p>
                <p className="text-[15px] leading-snug text-[#525252]">{n.body}</p>
              </div>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="text-xs text-[#737373]">
        Example. Exact numbers come from your own log: calories left from your food diary and target, glasses from your water count, exercises from
        today’s plan.
      </figcaption>
    </figure>
  );
}
