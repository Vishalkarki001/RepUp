import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /interval-running-workouts. Archetype "effort barcode": a graphite page where
 * every workout is drawn as a strip of bars, width = time and height = effort
 * (grey warm-up / recovery, rose work reps), like a barcode of the session.
 * The hero is one big strip; each workout card carries its own small strip.
 * Accent: rose #f43f5e on graphite #18181b (small text on light #be123c);
 * light FAQ band at the end.
 * Main keywords: interval running workouts, interval training for running,
 * 400m repeats, hill repeats, tempo run, speed workouts for beginners.
 */

const PATH = '/interval-running-workouts';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Interval Running Workouts: 6 Sessions to Try | RepUp',
  description:
    'Six interval running workouts with warm-up and cool-down: 6 × 400 m, 5 × 1 km, 30-30s, hill repeats, a pyramid and a tempo run, plus easier beginner versions.',
  keywords: [
    'interval running workouts',
    'interval training for running',
    '400m repeats workout',
    'hill repeats running',
    'tempo run',
    'speed workouts for beginners',
    'interval running for beginners',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How often should I do interval running?',
    a: 'Once a week is enough for most runners. Experienced runners may do two, with at least one easy day between them. Never do intervals on two days in a row, and keep the day before your long run easy.',
  },
  {
    q: 'What is a good interval workout for beginners?',
    a: 'Try 30-30s: after a 10-minute easy warm-up, run 30 seconds quicker and 60 seconds easy, 6 times, then cool down. Wait until you can run about 20–30 minutes without stopping before you add intervals.',
  },
  {
    q: 'How fast should intervals be?',
    a: 'Fast but controlled, not a sprint. Short reps like 400 m are around your 5K effort or a little quicker; 1 km reps are around 10K effort. You should finish the last rep at about the same speed as the first.',
  },
  {
    q: 'Do intervals burn more fat than easy running?',
    a: 'Per minute, intervals use more energy, but you cannot do as many minutes. For weight loss, total weekly activity and what you eat matter more. Intervals are best for getting faster and fitter.',
  },
  {
    q: 'Can I do interval running on a treadmill?',
    a: 'Yes. Set the speed for each rep and use the treadmill clock. Treadmills are easy to control, though changing speed takes a few seconds. Add a 1% incline if you like it to feel more like outdoor running.',
  },
  {
    q: 'Does RepUp have an interval timer?',
    a: 'No. RepUp does not time or beep for individual reps. It records the whole session with GPS: total km, time, average pace and a split for every km, with a voice update at every km. Time your reps with the run clock on screen or a simple wrist watch.',
  },
];

type Seg = [kind: 'easy' | 'work' | 'rest', minutes: number, effort: number];

const reps = (n: number, work: number, effort: number, rest: number): Seg[] =>
  Array.from({ length: n }, (_, i) => [['work', work, effort] as Seg, ...(i < n - 1 ? [['rest', rest, 2] as Seg] : [])]).flat();

const wrap = (main: Seg[]): Seg[] => [['easy', 10, 3.5], ...main, ['easy', 10, 3.5]];

const WORKOUTS: {
  name: string;
  tag: string;
  segs: Seg[];
  how: string;
  effort: string;
  beginner: string;
  why: string;
}[] = [
  {
    name: '6 × 400 m',
    tag: 'Short and quick',
    segs: wrap(reps(6, 2, 9, 1.5)),
    how: '6 repeats of 400 m (one lap of a standard track), with 90 seconds of slow jogging or walking between.',
    effort: '8–9 / 10. About your 5K race effort or a touch quicker. No chatting.',
    beginner: '4 × 400 m with 2 minutes easy between.',
    why: 'Teaches your legs to run quicker with good form.',
  },
  {
    name: '5 × 1 km',
    tag: 'Classic 10K session',
    segs: wrap(reps(5, 5.5, 7.5, 2.5)),
    how: '5 repeats of 1 km, with 2–3 minutes of easy jogging between.',
    effort: '7–8 / 10. About 10K race effort. A word or two at most.',
    beginner: '3 × 1 km with 3 minutes easy between.',
    why: 'Builds the ability to hold a strong pace for longer.',
  },
  {
    name: '30-30s',
    tag: 'Best first interval',
    segs: wrap(reps(10, 0.5, 8, 0.5)),
    how: '10 × 30 seconds quicker running, each followed by 30 seconds of easy jogging.',
    effort: '8 / 10 on the quick bits. Relaxed, quick feet, not a sprint.',
    beginner: '6 × 30 seconds quicker, 60 seconds easy.',
    why: 'Short enough to stay controlled, great for learning to change pace.',
  },
  {
    name: 'Hill repeats',
    tag: 'Strength + speed',
    segs: wrap(reps(6, 1, 9, 2)),
    how: '6–8 × 45–60 seconds up a steady hill, then walk or jog slowly back down to recover.',
    effort: '8–9 / 10 going up. Short steps, drive your arms, stay tall.',
    beginner: '4 × 30–45 seconds up a gentle slope.',
    why: 'Builds leg strength and power, and is kinder on the legs than flat sprints.',
  },
  {
    name: 'Pyramid 1-2-3-2-1',
    tag: 'Up and down',
    segs: wrap([
      ['work', 1, 8.5],
      ['rest', 1, 2],
      ['work', 2, 8],
      ['rest', 1, 2],
      ['work', 3, 7.5],
      ['rest', 1.5, 2],
      ['work', 2, 8],
      ['rest', 1, 2],
      ['work', 1, 8.5],
    ]),
    how: 'Hard for 1, 2, 3, 2 and 1 minutes, with 1–1½ minutes of easy jogging between each.',
    effort: '7–8 / 10. Slightly slower on the 3-minute rep, quicker on the 1-minute reps.',
    beginner: '1-2-1 minutes with 2 minutes easy between.',
    why: 'Keeps a session interesting and mixes speed with stamina.',
  },
  {
    name: 'Tempo run',
    tag: 'Comfortably hard',
    segs: wrap([['work', 20, 6.5]]),
    how: '15–20 minutes at a steady “comfortably hard” pace, without stopping.',
    effort: '6–7 / 10. You can say a few words, not full sentences.',
    beginner: '2 × 8 minutes with 2 minutes easy between.',
    why: 'Helps you hold a faster pace for longer, useful for 10K to marathon.',
  },
];

const EFFORT: { n: number; label?: string; note?: string }[] = [
  { n: 1 },
  { n: 2 },
  { n: 3, label: 'Easy', note: 'Full sentences' },
  { n: 4 },
  { n: 5 },
  { n: 6, label: 'Tempo', note: 'A few words' },
  { n: 7 },
  { n: 8, label: 'Intervals', note: 'A word or two' },
  { n: 9 },
  { n: 10, label: 'All-out', note: 'Not needed' },
];

const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#fb7185] uppercase';

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#fda4af] underline decoration-[#fda4af]/50 underline-offset-4 hover:decoration-[#fda4af]">
      {children}
    </Link>
  );
}

/** A session drawn as bars: width = minutes, height = effort. */
function Strip({ segs, tall }: { segs: Seg[]; tall?: boolean }) {
  return (
    <div aria-hidden className={`flex w-full items-end gap-[2px] ${tall ? 'h-40 sm:h-56' : 'h-16'}`}>
      {segs.map(([kind, min, effort], i) => (
        <span
          key={i}
          className={`min-w-[3px] rounded-t-[3px] ${kind === 'work' ? 'bg-[#f43f5e]' : kind === 'rest' ? 'bg-[#52525b]' : 'bg-[#3f3f46]'}`}
          style={{ flexGrow: min, flexBasis: 0, height: `${effort * 10}%` }}
        />
      ))}
    </div>
  );
}

export default function Page() {
  const hero = WORKOUTS[0];
  return (
    <LandingShell
      path={PATH}
      className="bg-[#18181b] text-white"
      jsonLd={[
        appLd('Free running tracker for interval sessions: GPS km, time, average pace and a split for every km, with voice updates. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Interval running workouts'),
      ]}
    >
      {/* Hero: effort barcode */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(50% 45% at 50% 85%, rgba(244,63,94,0.16), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#fb7185]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-[#e11d48] text-white hover:bg-[#be123c]"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pt-8 pb-16 sm:px-6 md:pt-14 md:pb-24">
          <div className="flex max-w-3xl flex-col gap-6">
            <p className="w-fit rounded-full border border-[#f43f5e]/40 bg-[#f43f5e]/10 px-3 py-1 text-xs font-medium text-[#fda4af]">
              6 workouts · beginner versions included
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.4rem]">
              Interval running workouts: <span className="text-[#fb7185]">work, rest, repeat</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/75">
              Six tried-and-tested sessions, from 30-30s to hill repeats, each with a warm-up, the reps, the rest and how hard it
              should feel. Pick one a week and log it free in RepUp.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-black/30 hover:bg-[#00b84f]"
              >
                Log my sessions free
              </Link>
              <a href="#workouts" className="rounded-xl border border-[#f43f5e]/50 px-6 py-3.5 text-base font-semibold hover:bg-[#f43f5e]/10">
                See the 6 workouts
              </a>
            </div>
          </div>
          <figure
            className="w-full rounded-3xl border border-white/10 bg-[#0f0f11] p-5 sm:p-8"
            role="img"
            aria-label="The 6 × 400 m session drawn as bars: a 10-minute easy warm-up, six tall rose work bars with short grey recovery bars between, and a 10-minute easy cool-down"
          >
            <div aria-hidden className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xl font-bold sm:text-2xl">{hero.name}</span>
              <span className="text-sm text-white/55">about 40 minutes in total</span>
            </div>
            <Strip segs={hero.segs} tall />
            <div aria-hidden className="mt-3 flex justify-between gap-2 border-t border-white/15 pt-3 text-[11px] font-medium text-white/55 sm:text-xs">
              <span>Warm-up 10 min</span>
              <span className="text-[#fda4af]">6 reps · 90 s easy between</span>
              <span>Cool-down 10 min</span>
            </div>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="border-y border-white/10 bg-[#202024]">
        <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
          <h2 className={kick}>Short answer: what is a good interval running workout?</h2>
          <p className="text-xl leading-relaxed sm:text-2xl">
            A good one has a 10-minute easy warm-up, a few short, fast-but-controlled reps with easy jogging between, and a 10-minute
            cool-down. Classics are 6 × 400 m, 5 × 1 km, 30-30s, hill repeats, a 1-2-3-2-1 pyramid and a 20-minute tempo run. Do one
            interval session a week; keep the rest of your runs easy.
          </p>
        </div>
      </section>

      {/* Effort guide */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Effort guide</p>
        <h2 className={h2}>How hard should intervals feel?</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
          Use a 1–10 effort scale and the talk test. RepUp has no heart rate, and you do not need it: how well you can speak is a
          good guide.
        </p>
        <ol className="mt-10 grid grid-cols-10 gap-1" aria-label="Effort scale from 1 to 10: 3 easy, full sentences; 6 tempo, a few words; 8 intervals, a word or two; 10 all-out, not needed">
          {EFFORT.map((e) => (
            <li key={e.n} aria-hidden className="flex min-w-0 flex-col items-center gap-2">
              <span
                className="h-3 w-full rounded-full"
                style={{ background: `color-mix(in srgb, #f43f5e ${e.n * 10}%, #3f3f46)` }}
              />
              <span className="text-xs font-semibold text-white/60 tabular-nums">{e.n}</span>
            </li>
          ))}
        </ol>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EFFORT.filter((e) => e.label).map((e) => (
            <li key={e.n} className="rounded-2xl border border-white/10 bg-[#202024] p-5">
              <p className="text-sm font-bold text-[#fb7185] tabular-nums">{e.n === 3 ? '3–4' : e.n === 6 ? '6–7' : e.n === 8 ? '7–9' : '10'} / 10</p>
              <h3 className="mt-1 text-lg font-semibold">{e.label}</h3>
              <p className="mt-0.5 text-[15px] text-white/70">“{e.note}”</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-white/75">
          The goal is an even session: your last rep about as fast as your first. If you are much slower by the end, you started too
          fast.
        </p>
      </section>

      {/* Workouts */}
      <section id="workouts" className="scroll-mt-8 border-y border-white/10 bg-[#202024]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The workouts</p>
          <h2 className={h2}>6 interval running workouts</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/75">
            Every bar chart shows the whole session: grey is easy running or recovery, rose is the work. All include a 10-minute
            warm-up and cool-down.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {WORKOUTS.map((w, i) => (
              <li key={w.name} className="flex flex-col rounded-3xl border border-white/10 bg-[#18181b] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">
                    <span className="mr-2 text-sm font-bold text-[#fb7185] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    {w.name}
                  </h3>
                  <span className="rounded-full bg-[#f43f5e]/15 px-2.5 py-0.5 text-xs font-semibold text-[#fda4af]">{w.tag}</span>
                </div>
                <div className="mt-5">
                  <Strip segs={w.segs} />
                </div>
                <dl className="mt-5 grid gap-3 text-[15px] leading-relaxed">
                  <div>
                    <dt className="font-semibold text-white">The session</dt>
                    <dd className="text-white/70">{w.how}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">How hard</dt>
                    <dd className="text-white/70">{w.effort}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">Why</dt>
                    <dd className="text-white/70">{w.why}</dd>
                  </div>
                </dl>
                <p className="mt-5 rounded-xl border border-dashed border-white/20 p-3 text-sm text-white/75">
                  <b className="text-[#fda4af]">Beginner version:</b> {w.beginner}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Warm-up + how often */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 [&>*]:min-w-0">
          <div>
            <p className={kick}>Every session</p>
            <h2 className={h2}>Warm-up and cool-down</h2>
            <ol className="mt-6 flex flex-col gap-4">
              {[
                ['10 minutes easy jogging', 'At a talking pace, to warm your muscles and get your breathing going.'],
                ['A few drills', 'Leg swings, high knees and butt kicks, about 20 seconds each.'],
                ['3–4 strides', '15–20 seconds building up to rep speed, then walk back. Now you are ready.'],
                ['Cool down: 10 minutes easy', 'Jog slowly, then walk a few minutes. Gentle stretching after is fine if you like it.'],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e11d48] text-sm font-bold">{i + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{t}</h3>
                    <p className="mt-0.5 text-[15px] leading-relaxed text-white/70">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className={kick}>How often</p>
            <h2 className={h2}>One interval day a week is plenty</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
              <p>
                Most runners do best with one interval or tempo session a week and easy running on the other days. Experienced
                runners may do two, never on back-to-back days.
              </p>
              <p>
                Start intervals only once you can run 20–30 minutes without stopping. Begin with the beginner versions, and rotate
                through the six workouts over a few weeks.
              </p>
              <p>
                Skip intervals if you are sore, ill or short on sleep. In hot weather, do them early in the morning and expect to run a
                bit slower. Stop if you feel chest pain, dizziness or sharp pain.
              </p>
              <p>
                Training for a race? These fit into the <L href="/marathon-training-plan">marathon training plan</L> and the guide to{' '}
                <L href="/improve-5k-time">running a faster 5K</L>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RepUp */}
      <section className="border-t border-white/10 bg-[#202024]">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="run-live" className="-rotate-2" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>How to time intervals and track them in RepUp</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/75">
              RepUp is a free running, gym and calorie tracker with no ads. Be clear on what it does: it records the whole session,
              not each rep. There is no interval timer and no beep between reps.
            </p>
            <ul className="mt-6 flex flex-col gap-4 text-[15px] leading-relaxed text-white/75">
              <li>
                <b className="text-white">Start one run for the whole session.</b> Tap Start before the warm-up and Finish after the
                cool-down. You get total km, time, average pace and a split for every km.
              </li>
              <li>
                <b className="text-white">Time reps with the run clock.</b> Glance at the clock on the run screen at the start of a
                rep and run until it reads 30 s, 1 minute or 2 minutes later. A simple wrist watch also works.
              </li>
              <li>
                <b className="text-white">Use landmarks for distance reps.</b> On a 400 m track, one lap is one rep. On roads, pick
                lamp posts or a measured stretch. GPS is not exact over very short distances.
              </li>
              <li>
                <b className="text-white">1 km reps fit the splits.</b> RepUp announces every km by voice, so 1 km reps that start on
                a km mark line up with your splits.
              </li>
              <li>
                <b className="text-white">On a treadmill,</b> use the machine’s clock and add the session to RepUp by hand. See the{' '}
                <L href="/treadmill-workout-log">treadmill workout log</L>.
              </li>
            </ul>
            <p className="mt-6 rounded-2xl border border-white/10 bg-[#18181b] p-4 text-[15px] leading-relaxed text-white/70">
              <b className="text-white">Do not switch apps mid-run.</b> RepUp is a web app: if you open a stopwatch app or the
              screen turns off, GPS pauses. Keep RepUp open with the screen on, and use the lock button. Work out rep paces with the{' '}
              <L href="/running-pace-calculator">pace calculator</L> before you go.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#fafafa] pt-4 text-[#0a0a0a]">
        <FaqSection faqs={FAQS} title="Interval running: questions" />
        <CtaBand
          title="One hard session a week. Log it free."
          body="RepUp records every run: km, time, pace and a split for every km. No ads."
          cta="Log my sessions free"
        />
      </div>
    </LandingShell>
  );
}
