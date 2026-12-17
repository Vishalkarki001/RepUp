import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Split, Steps } from '@/components/site/kit';

/**
 * Weekly gym leaderboard page.
 * Look: the dark brand hero with the leaderboard phone, then rules as a
 * plain table, a beginner-vs-pro example, anti-cheat cards and privacy.
 * Every number here is the app's real rule (src/lib/leaderboard.ts POINTS,
 * supabase/migrations/…_leaderboard.sql); keep them in step.
 * Main keywords: gym leaderboard app, workout leaderboard, fitness leaderboard app,
 * weekly workout challenge, gym challenge app free, fair fitness competition for beginners.
 */

const PATH = '/gym-leaderboard-app';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Gym Leaderboard App: Free Weekly Workout Challenge, Fair for Beginners',
  description:
    'RepUp’s free weekly gym leaderboard ranks effort and your own progress, not how much you lift, so beginners and pros compete fairly. Opt-in, resets every Monday.',
  keywords: [
    'gym leaderboard app',
    'workout leaderboard',
    'fitness leaderboard app',
    'weekly workout challenge',
    'gym challenge app free',
    'fair fitness competition for beginners',
    'workout points system',
    'gym motivation app India',
    'workout consistency challenge',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'What is RepUp’s gym leaderboard?',
    a: 'A free, opt-in weekly ranking inside RepUp’s Workout mode. You get points for finished workouts, for beating your own best on an exercise, and for training 3 or more times in the week. It resets every Monday at 00:00 India time (IST).',
  },
  {
    q: 'How are leaderboard points calculated?',
    a: '+10 for each day with a finished workout that has at least 3 ticked working sets (one workout a day counts). +5 for every exercise where you beat your own best (each exercise once a week, no weekly cap). +20 when you do 3 or more workouts in the week. There is no maximum: more training days and more bests mean more points.',
  },
  {
    q: 'Can a beginner beat an advanced lifter?',
    a: 'Yes. Points never use how much weight you lift. A “best” compares you only with your own last 8 weeks, so a beginner who adds 2.5 kg gets the same +5 as an advanced lifter who adds 2.5 kg. Turning up every week matters most.',
  },
  {
    q: 'Can people cheat on the leaderboard?',
    a: 'It is hard to fake. Only one workout a day counts, it needs 3 ticked working sets, warm-ups and impossible numbers (a weight over 1,000 or more than 100 reps) are ignored, a jump of more than 25% in one go is not counted as a best, and future dates are ignored. Points are worked out on RepUp’s server from your saved workouts; the app never sends points.',
  },
  {
    q: 'What do other people see if I join?',
    a: 'Your first name and last initial (for example “Vishal K.”), your profile photo, your points for the week and how many workouts and bests gave them. Never your weights, exercises, food diary or body weight. If you don’t join, nobody sees you.',
  },
  {
    q: 'How do I join the leaderboard?',
    a: 'Open RepUp in Workout mode, tap Leaderboard (in the menu, or the card on the Workout screen) and tap “Show me on the leaderboard”. You can hide yourself again from the same page at any time.',
  },
  {
    q: 'When does the leaderboard reset?',
    a: 'Every Monday at 00:00 India time (IST). Last week stays open until Monday 12:00 IST, so a Sunday-night workout saved late (no internet) still counts. Last week’s winner is shown at the top of the new week.',
  },
  {
    q: 'Why didn’t my workout count?',
    a: 'Your week is shown as a Monday-to-Sunday strip: a tick for a day that counted, and “!” with the reason for a day that didn’t. The usual reasons: fewer than 3 ticked sets, a second workout on the same day, or the workout wasn’t finished.',
  },
  {
    q: 'How fast does the leaderboard update?',
    a: 'Your own points update as soon as the workout is saved to your account. Everyone else’s changes show within about 30 seconds while the leaderboard is open. A workout logged offline counts once your phone is back online and it is saved.',
  },
  {
    q: 'Can I make a leaderboard just for my gym friends?',
    a: 'Not yet. There is one weekly board for everyone on RepUp who joins. You can share your rank as a picture (WhatsApp, Instagram) with the “Share my rank” button.',
  },
  {
    q: 'Is the leaderboard free?',
    a: 'Yes. Like the rest of RepUp it is free, with no ads and no paid tier.',
  },
];

const JOIN = [
  { name: 'Open the Leaderboard', text: 'In Workout mode, tap Leaderboard in the menu (or the Leaderboard card on the Workout screen).' },
  { name: 'Join', text: 'Tap “Show me on the leaderboard”. You appear straight away with your points for this week.' },
  { name: 'Train and tick your sets', text: 'Finish a workout with at least 3 ticked sets to get +10 for the day. Beat your own best for +5.' },
];

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        appLd('Free gym workout tracker with an opt-in weekly leaderboard that ranks effort and personal progress, not how much you lift.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Gym leaderboard app'),
        howToLd('How to join the RepUp weekly gym leaderboard', JOIN),
      ]}
    >
      <Hero
        kicker="New in RepUp · Weekly leaderboard"
        title={
          <>
            A gym leaderboard that ranks <Hl>effort, not ego</Hl>
          </>
        }
        intro="Points for turning up and for beating your own best, never for how much you lift. So a beginner in their first month can top the week ahead of someone who has lifted for years."
        cta="Join the leaderboard free"
        secondary={{ href: '#points', label: 'How points work' }}
        bullets={['Free, no ads', 'Fair for beginners', 'Opt-in', 'Resets every Monday']}
        mock={<PhoneMock screen="leaderboard" />}
      />

      <ShortAnswer label="How does the RepUp leaderboard work?">
        Each week you earn <b>+10</b> for every day you finish a workout (3+ ticked sets), <b>+5</b> each time you beat your own best on an exercise
        (each exercise once a week, no cap) and a <b>+20</b> bonus for 3 or more workouts. It resets every Monday, and only people who choose to
        join are shown.
      </ShortAnswer>

      <Section id="points" tone="white" kicker="The rules" title="How points work" intro="Three rules, the same for everyone. Nothing else counts.">
        <DataTable
          head={['What you do', 'Points', 'Limit']}
          highlight={1}
          rows={[
            ['Finish a workout with 3+ ticked working sets', '+10', 'One workout a day'],
            ['Beat your own best on an exercise', '+5', 'Each exercise once a week, no cap'],
            ['3 or more workouts in the week', '+20', 'Once a week'],
          ]}
          caption="A “best” is your best estimated one-rep max on that exercise (or most reps, for bodyweight moves) compared with your own previous 8 weeks."
        />
      </Section>

      <Section
        kicker="Fair for every level"
        title="Why a beginner can win the week"
        intro="Most gym leaderboards rank the heaviest lift, so the same strong people win every time. RepUp compares you only with yourself."
      >
        <DataTable
          head={['This week', 'Workouts', 'Own bests beaten', 'Points']}
          highlight={3}
          rows={[
            ['A beginner, first month in the gym', '4 (+40)', '3 (+15)', '40 + 15 + 20 = 75'],
            ['A lifter with 5 years of training', '4 (+40)', '1 (+5)', '40 + 5 + 20 = 65'],
            ['Someone who trained every day', '7 (+70)', '10 (+50)', '70 + 50 + 20 = 140'],
          ]}
          caption="The beginner ranks higher this week even though the experienced lifter moves far more weight: both trained 4 times, and the beginner beat their own best more often."
        />
        <div className="mt-8">
          <Cards
            items={[
              { title: 'Your bests, not their weights', body: 'Adding 2.5 kg to your own bench press is worth the same +5 whether you press 30 kg or 130 kg.' },
              { title: 'Turning up wins', body: 'Most points come from workouts (+10 a day) and the 3-workout bonus (+20). Consistency beats one heroic session.' },
              { title: 'A fresh start every Monday', body: 'Everyone starts the week at 0, so a bad week is forgotten by Monday. Last week’s winner gets a mention at the top.' },
            ]}
          />
        </div>
      </Section>

      <Section tone="white" kicker="Hard to fake" title="Points you have to earn" intro="Every point is worked out on RepUp’s server from the workouts you saved. The app never sends a score.">
        <Cards
          items={[
            { title: 'One workout a day', body: 'Two sessions on the same day still count as one +10.' },
            { title: '3 ticked sets minimum', body: 'Warm-up sets and sets you didn’t tick don’t count.' },
            { title: 'No impossible numbers', body: 'A set with a weight over 1,000 or more than 100 reps is ignored, and so are workouts dated in the future.' },
            { title: 'No 25% jumps', body: 'A best more than 25% above your previous best in one go isn’t counted: usually a typo or a kg/lb mix-up.' },
            { title: 'A best has to be real', body: 'Each exercise counts once a week, and it has to beat your own best from the last 8 weeks. A brand-new exercise gives nothing until there is a best to beat.' },
            { title: 'Last week is final', body: 'Last week closes on Monday at 12:00 IST. Editing old workouts after that doesn’t change it.' },
          ]}
        />
      </Section>

      <Split kicker="No guessing" title="See which days counted, and why" mock={<PhoneMock screen="leaderboard" theme="light" />}>
        <div className="flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
          <p>
            Your card shows the week as Monday to Sunday: a <b>tick</b> for every day that earned +10 and a <b>!</b> for a day that didn’t, with the
            reason underneath, for example <i>“Saturday didn’t count: under 3 ticked sets.”</i>
          </p>
          <p>
            Next to it: your rank, how your points add up (workouts × 10, bests × 5, bonus), how many points you need to move up, and your place last
            week.
          </p>
          <p>
            Tick your sets as you go in the <A href="/workout-log">workout log</A>, and RepUp’s <A href="/progressive-overload-tracker">progressive overload</A>{' '}
            targets show you how to beat your best next time.
          </p>
        </div>
      </Split>

      <Section kicker="Private by default" title="You choose to be on it" width="narrow">
        <div className="flex flex-col gap-4">
          <Callout title="If you join, others see only this">
            Your first name and last initial (“Vishal K.”), your profile photo, your points this week, and how many workouts and bests gave them.
          </Callout>
          <Callout tone="note" title="Never shown">
            Your weights, exercises, workout notes, runs, food diary and body weight. Until you tap Join, nobody sees you at all, and you can hide yourself
            again any time. Read the <A href="/privacy">privacy policy</A>.
          </Callout>
        </div>
      </Section>

      <Section tone="white" kicker="Takes 10 seconds" title="How to join">
        <Steps steps={JOIN.map((s) => ({ title: s.name, body: s.text }))} />
        <p className="mt-6 text-[#525252]">
          New to the gym? Start with the <A href="/beginner-gym-workout-plan">beginner gym plan</A>: 3 workouts a week already earns the +20 bonus.
        </p>
      </Section>

      <FaqSection faqs={FAQS} title="Leaderboard questions" />
      <CtaBand title="This week’s board resets on Monday." body="Free, no ads. Log your first workout today and see where you land." cta="Join the leaderboard free" />
    </LandingShell>
  );
}
