import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Steps } from '@/components/site/kit';

/**
 * "/free-gym-app-no-ads". Angle: money and trust. Everything is free, nothing
 * is locked, no ads, no subscription, no selling data. (The offline angle lives
 * on /offline-workout-tracker and the India angle on /fitness-tracker-app-india.)
 * Look: dark brand hero with the workout-log phone, a "what's free" card grid,
 * a dark "what you won't see" band, a brand-free comparison table, install steps.
 * Every feature named here exists in the app (src/components, src/lib); the
 * privacy wording follows /privacy and the "how is it free" answer follows /about.
 * Main keywords: free gym app no ads, gym app without subscription,
 * free workout app no ads, best free gym tracker app.
 */

const PATH = '/free-gym-app-no-ads';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Free Gym App With No Ads and No Subscription | RepUp',
  description:
    'RepUp is a free gym app with no ads and no subscription: log sets, reps and kg, see progress charts, track runs and count Indian food calories. Nothing locked.',
  keywords: [
    'free gym app no ads',
    'gym app without subscription',
    'free workout app no ads',
    'best free gym tracker app',
    'free workout tracker no paywall',
    'gym app no in-app purchases',
    'free gym log app',
    'workout tracker free forever',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'Is RepUp really free?',
    a: 'Yes. RepUp is free to use, with no ads, no subscription, no paid plan and no trial that runs out. You need an email address or a Google account to sign up, so your workouts are saved to your account.',
  },
  {
    q: 'How is RepUp free with no ads?',
    a: 'RepUp is a small independent project, built and run by one developer, Vishal Karki, in Almora, India. It started as his own tracker for gym, runs and food, and it is kept free on purpose. There is no paid version to push you towards, and your data is never sold to pay for it.',
  },
  {
    q: 'Are any features locked behind a subscription?',
    a: 'No. Workout logging, progress charts, history, the plate calculator, PDF export, the weekly leaderboard, GPS run tracking, the Indian food calorie counter, barcode scan, reminders and Ask Coach are all free. The only limit is on Ask Coach: up to 20 questions a day, the same for everyone.',
  },
  {
    q: 'Do I have to download it from an app store?',
    a: 'No. RepUp installs from your browser. On Android or a computer, open it in Chrome and choose Install app. On iPhone, open it in Safari, tap Share, then Add to Home Screen. It then opens from your home screen like any other app.',
  },
  {
    q: 'Does RepUp sell my data or track me with cookies?',
    a: 'No. RepUp does not show ads, does not sell or rent your data, never shares it with advertisers and does not use tracking or advertising cookies. It uses a login cookie to keep you signed in, nothing for ads or tracking. The privacy policy has the details.',
  },
  {
    q: 'Can I log workouts without internet?',
    a: 'Yes. Once you have opened RepUp and logged in, you can keep logging sets at the gym with no signal. It saves to your account when you are back online.',
  },
  {
    q: 'Can I delete my data?',
    a: 'Yes. You can edit or delete any workout, and Settings → Delete my account permanently deletes your account, workouts and profile photo.',
  },
  {
    q: 'What is the best free gym tracker app?',
    a: 'The best one is the one you keep using. Look for three things: it shows what you lifted last time, it shows your progress over weeks, and it doesn’t stop you with ads or a paywall halfway through a workout. RepUp does all three for free.',
  },
];

const INSTALL = [
  { name: 'Open RepUp in your browser', text: 'Go to getrepup.vercel.app in Chrome (Android or computer) or Safari (iPhone). Nothing to download from a store.' },
  { name: 'Sign up free', text: 'Create an account with your email or Google. No card, no trial, nothing to cancel later.' },
  {
    name: 'Add it to your home screen',
    text: 'Android or computer: tap Install app (or ⋮ menu → Install app). iPhone: Share → Add to Home Screen. RepUp now opens like a normal app.',
  },
];

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free gym workout tracker with no ads, no subscription and no locked features: workouts, runs and Indian food calories in one app.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Free gym app with no ads'),
        howToLd('How to install RepUp, the free gym app with no ads', INSTALL),
      ]}
    >
      <Hero
        kicker="Free · No ads · No subscription"
        title={
          <>
            The free gym app with <Hl>no ads and no subscription</Hl>
          </>
        }
        intro="Log your sets, reps and kg, see what to beat next time and watch your progress. Every feature is free for everyone. No ads between sets, no paywall, no trial that runs out."
        cta="Start free"
        secondary={{ href: '#whats-free', label: 'See what’s free' }}
        bullets={['No ads', 'No paywall', 'No card needed', 'Nothing locked']}
        mock={<PhoneMock screen="log" />}
      />

      <ShortAnswer label="Is there a free gym app with no ads?">
        Yes. <b>RepUp</b> is a free gym workout tracker with <b>no ads, no subscription and no locked features</b>. It logs your sets, reps and kg,
        shows what you lifted last time, and also tracks runs and Indian food calories. It installs from your browser on Android, iPhone or a computer.
      </ShortAnswer>

      <Section
        id="whats-free"
        tone="white"
        kicker="What’s free"
        title="Everything. There is no paid version."
        intro="Every RepUp account gets every feature. Here is what that includes."
      >
        <Cards
          cols={2}
          items={[
            {
              tag: 'Workout',
              title: 'Gym log that shows what to beat',
              body: (
                <>
                  A weekly plan by day, sets, reps and kg (or lb), and last time next to every exercise, with{' '}
                  <A href="/progressive-overload-tracker">progressive overload</A> tips like “go up to 62.5 kg today”. Plus a plate calculator.
                </>
              ),
            },
            {
              tag: 'Progress',
              title: 'History, charts and PDF',
              body: 'A history calendar of every workout, progress charts for your lifts and body weight, a PDF download of any finished workout, and the opt-in weekly leaderboard.',
            },
            {
              tag: 'Running',
              title: 'GPS runs and walks',
              body: (
                <>
                  Distance, pace, km splits and a route map, with a voice call-out every km. Forgot your phone? Add a run by hand. More on the{' '}
                  <A href="/running-tracker-app">running tracker</A>.
                </>
              ),
            },
            {
              tag: 'Food',
              title: 'Indian food calorie counter',
              body: (
                <>
                  Calories, protein, carbs and fat for Indian foods, barcode scan for packaged food, and a water tracker. See the{' '}
                  <A href="/calorie-counter-app">calorie counter</A>.
                </>
              ),
            },
            {
              tag: 'Ask Coach',
              title: 'An AI coach that reads your own data',
              body: 'Ask about your training or food and Coach answers from your last 7 days and last 4 weeks in RepUp. Up to 20 questions a day, free.',
            },
            {
              tag: 'Extras',
              title: 'Reminders, offline, dark mode',
              body: (
                <>
                  Reminders for workouts, runs, meals and water, plus a weekly report. Logging works with no signal at the gym (
                  <A href="/offline-workout-tracker">offline tracker</A>). Light and dark mode.
                </>
              ),
            },
          ]}
        />
      </Section>

      <Section tone="dark" kicker="What you won’t see" title="No catch in the small print" width="narrow">
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            ['No ads', 'Not between sets, not on the home screen, not anywhere.'],
            ['No paywall', 'No “unlock Pro” screen. Every feature is already yours.'],
            ['No subscription', 'No monthly or yearly plan, no free trial, no card to enter.'],
            ['No selling your data', 'No tracking or advertising cookies, and your data is never sold or shared with advertisers.'],
          ].map(([title, body]) => (
            <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="flex items-center gap-2 text-lg font-semibold">
                <span aria-hidden className="text-[#4dff99]">
                  ✕
                </span>{' '}
                {title}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-white/70">{body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        kicker="Side by side"
        title="RepUp vs a typical paid gym app"
        intro="A general picture, not about any one app. Plenty of apps are good; this is just what to check before you pay."
      >
        <DataTable
          head={['', 'RepUp', 'Typical paid gym app']}
          highlight={1}
          rows={[
            ['Price', 'Free', 'Often a monthly or yearly subscription'],
            ['Ads', 'None', 'Free versions sometimes show ads'],
            ['Progress charts and full history', 'Free', 'Sometimes kept for paying users'],
            ['Last time + what to lift today', 'Free', 'Varies'],
            ['Runs with GPS', 'In the same app', 'Usually a separate app'],
            ['Indian food calories', 'In the same app', 'Usually a separate app'],
            ['How you install it', 'From the browser', 'Usually an app store download'],
          ]}
          caption="“Typical” means a general pattern, not a claim about a particular app. Always check an app’s own pricing page."
        />
      </Section>

      <Section tone="white" kicker="Takes a minute" title="How to get RepUp free">
        <Steps steps={INSTALL.map((s) => ({ title: s.name, body: s.text }))} />
        <div className="mt-6">
          <Callout tone="note">
            On iPhone, reminders work once RepUp is on your home screen. New to the gym? Start with the{' '}
            <A href="/beginner-gym-workout-plan">beginner gym plan</A>, then log it in the <A href="/workout-log">workout log</A>.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} title="Free gym app questions" />
      <CtaBand title="Free means free." body="No ads, no subscription, no card. Log your first workout in a minute." cta="Start free" />
    </LandingShell>
  );
}
