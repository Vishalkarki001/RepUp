import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';

/**
 * /walking-for-weight-loss. Archetype "tarazu": a pale-lilac page whose hero is
 * a drawn two-pan shop balance (SVG), "food in 1,800 kcal" riding high and
 * "energy out 2,300 kcal" sitting low, with the ~500 kcal gap = about ½ kg a
 * week. Accent: lime-olive #047a3a (small text #064e2a, ink #06170e).
 * Main keywords: walking for weight loss, how much to walk to lose weight,
 * brisk walking for weight loss, walking plan for weight loss, can walking
 * reduce belly fat, walking weight loss India.
 */

const PATH = '/walking-for-weight-loss';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Walking for Weight Loss: How Much to Walk a Day | RepUp',
  description:
    'Walking for weight loss made simple: the calorie gap, a 6-week plan up to 45–60 min a day, brisk pace, stairs, food tracking and a realistic ½ kg a week.',
  keywords: [
    'walking for weight loss',
    'how much to walk to lose weight',
    'brisk walking for weight loss',
    'walking plan for weight loss',
    'can walking reduce belly fat',
    'walking weight loss India',
    'how many minutes walk to lose weight',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How much should I walk a day to lose weight?',
    a: 'Build up to about 45–60 minutes of brisk walking most days. That uses very roughly 150–250 kcal a day for many adults. Pair it with eating a bit less and you can aim for about ½ kg a week.',
  },
  {
    q: 'Can I lose weight by walking alone, without dieting?',
    a: 'Slowly, if at all. An hour of walking uses a few hundred kcal, which a couple of biscuits and a sweet chai can cancel out. Most people lose weight more reliably by walking daily and eating a little less, rather than walking alone.',
  },
  {
    q: 'Can walking reduce belly fat?',
    a: 'You cannot choose where you lose fat. Walking plus a calorie deficit lowers body fat overall, and belly fat usually goes down along with the rest. A smaller waist over a few months is a good sign it is working.',
  },
  {
    q: 'Is it better to walk fast or walk longer?',
    a: 'Both help. Brisk walking uses more energy per minute, and walking longer adds up minutes. Start with time, then make part of each walk brisk. Uphill walking and stairs add more effort without having to go faster.',
  },
  {
    q: 'How fast should I lose weight by walking?',
    a: 'About ½ kg a week is a realistic, sustainable pace for most people. The first week may drop more (mostly water). Weight jumps up and down day to day, so look at the weekly trend, not one morning.',
  },
  {
    q: 'Is walking or running better for weight loss?',
    a: 'Running uses about twice the energy per km, but walking is easier to do every day and is gentle on the joints. The best one is the one you will keep doing. Many people walk daily and add a few runs later.',
  },
  {
    q: 'Can RepUp track my walks and my food?',
    a: 'Yes, free with no ads. In Running mode, pick Walk to record km, time, pace, steps and calories (~). In Food mode, log your meals from about 1,000 Indian foods and set a “lose fat” calorie target. Keep the screen on while tracking a walk.',
  },
];

/** [week, walk time, days, focus, weekly total] */
const PLAN: [string, string, string, string, string][] = [
  ['Week 1', '20–30 min', '5 days', 'Comfortable pace. Just build the habit.', '~2 h'],
  ['Week 2', '30 min', '5 days', 'Brisk for the middle 20 minutes.', '~2½ h'],
  ['Week 3', '35–40 min', '6 days', 'One walk with a slope or a few flights of stairs.', '~3¾ h'],
  ['Week 4', '45 min', '6 days', 'Brisk most of the way.', '~4½ h'],
  ['Week 5', '45–60 min', '6 days', 'Split into 2 walks if easier. Add 2 short strength sessions.', '~5 h'],
  ['Week 6+', '45–60 min', '6–7 days', 'One longer weekend walk of 75–90 min. Keep the strength.', '~5½–6 h'],
];

const ink = 'text-[#06170e]';
const olive = 'text-[#064e2a]';
const h2 = `text-3xl font-semibold tracking-tight text-balance sm:text-4xl ${ink}`;
const kick = `mb-3 text-sm font-semibold tracking-wide uppercase ${olive}`;

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#047a3a] underline decoration-[#047a3a]/40 underline-offset-4 hover:decoration-[#047a3a]">
      {children}
    </Link>
  );
}

/** Two-pan shop balance: the lighter "food in" pan rides high, "energy out" sits low. */
function Tarazu() {
  return (
    <figure className="mx-auto flex w-full max-w-md flex-col items-center gap-4">
      <svg
        viewBox="0 0 400 290"
        className="w-full"
        role="img"
        aria-label="A balance scale. Food in, 1,800 kcal, rides high. Energy out, 2,300 kcal including about 200 kcal of walking, sits low. The gap is about 500 kcal a day."
      >
        <rect x="150" y="270" width="100" height="12" rx="6" fill="#06170e" />
        <rect x="195" y="58" width="10" height="214" rx="4" fill="#06170e" />
        <line x1="62" y1="42" x2="338" y2="78" stroke="#06170e" strokeWidth="8" strokeLinecap="round" />
        <circle cx="200" cy="60" r="11" fill="#047a3a" stroke="#06170e" strokeWidth="4" />
        <path d="M200 30 L190 46 L210 46 Z" fill="#047a3a" />
        {/* left pan: food in (high) */}
        <line x1="62" y1="42" x2="22" y2="122" stroke="#06170e" strokeWidth="2" />
        <line x1="62" y1="42" x2="102" y2="122" stroke="#06170e" strokeWidth="2" />
        <path d="M16 122 Q62 156 108 122 Z" fill="#c6f6d8" stroke="#06170e" strokeWidth="3" strokeLinejoin="round" />
        <text x="62" y="176" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e2a" letterSpacing="1.5">
          FOOD IN
        </text>
        <text x="62" y="200" textAnchor="middle" fontSize="21" fontWeight="800" fill="#06170e">
          1,800 kcal
        </text>
        {/* right pan: energy out (low) */}
        <line x1="338" y1="78" x2="298" y2="158" stroke="#06170e" strokeWidth="2" />
        <line x1="338" y1="78" x2="378" y2="158" stroke="#06170e" strokeWidth="2" />
        <path d="M292 158 Q338 192 384 158 Z" fill="#047a3a" stroke="#06170e" strokeWidth="3" strokeLinejoin="round" />
        <text x="335" y="212" textAnchor="middle" fontSize="12" fontWeight="700" fill="#064e2a" letterSpacing="1.5">
          ENERGY OUT
        </text>
        <text x="335" y="236" textAnchor="middle" fontSize="21" fontWeight="800" fill="#06170e">
          2,300 kcal
        </text>
        <text x="335" y="254" textAnchor="middle" fontSize="11" fill="#064e2a">
          incl. ~200 from walking
        </text>
      </svg>
      <figcaption className="rounded-full bg-[#06170e] px-4 py-2 text-center text-sm font-semibold text-white">
        ~500 kcal a day gap ≈ about <span className="text-[#8dffb8]">½ kg a week</span>
      </figcaption>
    </figure>
  );
}

export default function Page() {
  return (
    <LandingShell
      path={PATH}
      className="bg-[#f0fdf5]"
      jsonLd={[
        appLd('Free walking tracker and calorie counter: GPS km, steps and calories (~) for every walk, plus a food diary with Indian foods. No ads.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Walking for weight loss'),
      ]}
    >
      {/* Hero: tarazu */}
      <section className="relative overflow-hidden border-b border-[#c6f6d8] bg-[#f0fdf5]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(45% 55% at 78% 45%, rgba(4,122,58,0.12), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#047a3a]"
          loginClass="text-[#1a3324] hover:text-[#06170e]"
          ctaClass="bg-[#06170e] text-white hover:bg-[#1a3324]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className={`w-fit rounded-full bg-[#047a3a]/10 px-3 py-1 text-xs font-semibold ${olive}`}>Walk more · eat a little less</p>
            <h1 className={`text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem] ${ink}`}>
              Walking for weight loss: <span className="text-[#047a3a]">tip the balance</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#1a3324]">
              Walking is the easiest exercise to do every day. Add a small change to what you eat and the scale tips your way. Here is
              how much to walk, how fast, and what to expect.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={SIGNUP_HREF}
                className="rounded-xl bg-[#00c853] px-6 py-3.5 text-base font-semibold text-[#04140a] shadow-lg shadow-[#00c853]/25 hover:bg-[#00b84f]"
              >
                Track walks and food free
              </Link>
              <a href="#plan" className="rounded-xl border border-[#8dffb8] bg-white px-6 py-3.5 text-base font-semibold text-[#06170e] hover:bg-[#e3fbec]">
                See the walking plan
              </a>
            </div>
          </div>
          <Tarazu />
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
        <h2 className={`text-sm font-semibold tracking-wide uppercase ${olive}`}>Short answer: can walking help you lose weight?</h2>
        <p className={`mt-3 text-xl leading-relaxed sm:text-2xl ${ink}`}>
          Yes, especially with a small change in what you eat. Build up to 45–60 minutes of brisk walking most days, which uses very
          roughly 150–250 kcal a day, and eat about 300 kcal less. That gap of around 500 kcal a day adds up to about ½ kg of weight
          loss a week for many people.
        </p>
      </section>

      {/* The gap */}
      <section className="border-y border-[#c6f6d8] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>How it works</p>
          <h2 className={h2}>The calorie gap: walking + food</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#404040]">
            You lose fat when your body uses more energy than you eat. Walking makes the “out” side heavier. Eating a bit less makes the
            “in” side lighter. Doing both is far easier than doing only one.
          </p>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ['Walking adds', '~200 kcal', 'A brisk 60-minute walk (about 5–6 km) for a 70 kg person, at roughly 0.5 kcal per kg per km.'],
              ['Food saves', '~300 kcal', 'Two fewer biscuits with chai, one less roti, less oil in the sabzi and no sugary drink.'],
              ['The gap', '~500 kcal/day', 'About 3,500 kcal a week, close to ½ kg of body fat. Rough maths, but it points the right way.'],
            ].map(([t, n, b], i) => (
              <li
                key={t}
                className={`rounded-2xl p-6 ${i === 2 ? 'bg-[#06170e] text-white' : 'bg-[#f0fdf5] ring-1 ring-[#c6f6d8]'}`}
              >
                <p className={`text-sm font-semibold ${i === 2 ? 'text-[#8dffb8]' : olive}`}>{t}</p>
                <p className={`mt-1 text-3xl font-semibold tracking-tight tabular-nums ${i === 2 ? 'text-white' : ink}`}>{n}</p>
                <p className={`mt-3 text-[15px] leading-relaxed ${i === 2 ? 'text-white/75' : 'text-[#525252]'}`}>{b}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
            Want your own numbers? The <L href="/calorie-calculator">calorie calculator</L> shows your maintenance calories and a
            target for losing about ½ kg a week. Thinking of running instead? Compare in{' '}
            <L href="/running-for-weight-loss">running for weight loss</L>.
          </p>
        </div>
      </section>

      {/* Plan */}
      <section id="plan" className="mx-auto w-full max-w-6xl scroll-mt-8 px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>How much to walk</p>
        <h2 className={h2}>A 6-week walking plan for weight loss</h2>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#404040]">
          Start where you are and add a little each week. If a week felt hard, repeat it. You can split any day into two shorter walks,
          for example morning and after dinner.
        </p>
        <figure className="mt-10 flex flex-col gap-2">
          <div className="overflow-x-auto rounded-2xl border border-[#c6f6d8] bg-white">
            <table className="w-full text-left text-[15px]" style={{ minWidth: 620 }}>
              <thead className="bg-[#e3fbec] text-[#1a3324]">
                <tr>
                  <th scope="col" className="p-4 font-semibold">Week</th>
                  <th scope="col" className="p-4 font-semibold text-[#047a3a]">Each walk</th>
                  <th scope="col" className="p-4 font-semibold">Days</th>
                  <th scope="col" className="p-4 font-semibold">Focus</th>
                  <th scope="col" className="p-4 font-semibold">Week total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e3fbec]">
                {PLAN.map(([w, time, days, focus, total]) => (
                  <tr key={w}>
                    <th scope="row" className={`p-4 font-semibold whitespace-nowrap ${ink}`}>
                      {w}
                    </th>
                    <td className="p-4 font-semibold whitespace-nowrap text-[#047a3a] tabular-nums">{time}</td>
                    <td className="p-4 whitespace-nowrap text-[#525252]">{days}</td>
                    <td className="p-4 text-[#525252]">{focus}</td>
                    <td className="p-4 whitespace-nowrap text-[#525252] tabular-nums">{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="text-sm text-[#047a3a]/80">A general guide, not a medical programme. Rest or walk easy on the other days.</figcaption>
        </figure>
      </section>

      {/* Brisk + incline */}
      <section className="border-y border-[#c6f6d8] bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20 [&>*]:min-w-0">
          <div>
            <p className={kick}>Pace</p>
            <h2 className={h2}>What counts as brisk walking?</h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] leading-relaxed text-[#404040]">
              <p>
                Brisk means walking with purpose: you breathe faster and feel warm, you can still talk, but you would not want to sing.
                For many adults that is about 5–6 km an hour.
              </p>
              <p>
                In RepUp, pace is shown in minutes per km. Brisk is usually around <b className={ink}>10–12 minutes per km</b>. Slower than
                about 13–14 minutes per km is more of a stroll, which is still good for you, just gentler.
              </p>
              <p>Swing your arms, take quick, natural steps and stand tall. Do not force giant strides.</p>
            </div>
          </div>
          <div>
            <p className={kick}>More effort, same speed</p>
            <h2 className={h2}>Slopes, stairs and treadmill incline</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                ['Find a slope', 'A hilly park road or a quiet sloping lane makes the same walk harder without walking faster.'],
                ['Use the stairs', 'Climb a few flights in your building once or twice a day. Hold the rail and go down slowly.'],
                ['Treadmill incline', 'At the gym, set 3–8% incline at a brisk speed. Do not hold the handrails.'],
                ['Go a little longer', 'A long weekend walk of 75–90 minutes adds a good chunk to your week.'],
              ].map(([t, b]) => (
                <li key={t} className="rounded-2xl bg-[#f0fdf5] p-4 ring-1 ring-[#c6f6d8]">
                  <p className={`font-semibold ${ink}`}>{t}</p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-[#525252]">{b}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-[#525252]">
              If you have knee or hip pain, keep to flat ground and check with a doctor or physiotherapist before adding stairs.
            </p>
          </div>
        </div>
      </section>

      {/* Food + strength + expectations */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>The other pieces</p>
        <h2 className={h2}>Food, strength and what to expect</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              t: 'Track your food',
              b: 'Most weight loss comes from the plate. Write down what you eat for a couple of weeks: it shows where the easy 300 kcal are hiding, often oil, sweets, snacks and sugary chai.',
            },
            {
              t: 'Add strength twice a week',
              b: 'Two short sessions of squats, push-ups and rows at home or the gym help you keep muscle while you lose fat, so more of the weight you lose is fat.',
            },
            {
              t: 'Expect about ½ kg a week',
              b: 'Some weeks more, some weeks nothing. Weight goes up and down by ½–1 kg day to day with water and salt. Weigh at the same time and watch the weekly average.',
            },
          ].map((c, i) => (
            <li key={c.t} className="rounded-2xl border border-[#c6f6d8] bg-white p-6">
              <span className="flex size-9 items-center justify-center rounded-full bg-[#047a3a] text-sm font-bold text-white">{i + 1}</span>
              <h3 className={`mt-4 text-lg font-semibold ${ink}`}>{c.t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#525252]">{c.b}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-[#404040]">
          Not losing after 3–4 weeks? Check your food log first, then add 10–15 minutes to your daily walk. A smaller waist, easier
          stairs and better sleep are signs of progress too. Counting steps instead of minutes? See{' '}
          <L href="/10000-steps-a-day">10,000 steps a day</L>.
        </p>
      </section>

      {/* Safety */}
      <section className="bg-[#06170e] text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="mb-3 text-sm font-semibold tracking-wide text-[#8dffb8] uppercase">Stay safe</p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Walking safely</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['Check with a doctor first', 'if you have heart disease, high blood pressure, diabetes, joint problems or a lot of weight to lose.'],
              ['On diabetes medicine?', 'Longer walks can lower blood sugar. Ask your doctor, and carry a small snack.'],
              ['Beat the heat', 'In summer, walk early morning or after sunset, and drink water before and after.'],
              ['Be seen', 'Walk on footpaths or in parks where you can. After dark, wear light colours and face oncoming traffic.'],
              ['Good shoes', 'Comfortable walking or running shoes that fit. Old, flat slippers are hard on feet and knees.'],
              ['No crash diets', 'Eating very little while walking a lot leaves you tired and hungry. A small, steady gap lasts longer.'],
            ].map(([t, b]) => (
              <li key={t} className="rounded-2xl border border-white/10 border-l-4 border-l-[#00c853] bg-white/[0.04] p-5">
                <h3 className="font-semibold">{t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/70">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RepUp */}
      <section className="border-b border-[#c6f6d8] bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="food" theme="light" />
          </div>
          <div>
            <p className={kick}>In RepUp</p>
            <h2 className={h2}>Track your walks and food in one free app</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-[#404040]">
              RepUp is a free walking, running, gym and calorie tracker with no ads. Both sides of the balance, in one account.
            </p>
            <ol className="mt-6 flex flex-col gap-4">
              {[
                ['Set a target in Food mode', 'Use Know your calories and pick “lose fat” (about ½ kg a week), or type your own target.'],
                ['Log your meals', 'Search about 1,000 Indian foods with roti, katori and piece servings. Set oil or ghee to less, normal or extra.'],
                ['Track every walk', 'In Running mode, pick Walk and Start: km, time, pace, steps and calories (~). Keep the screen on while you walk.'],
                ['Watch the trend', 'Log your weight and see the chart, along with your weekly km.'],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#047a3a] text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className={`font-semibold ${ink}`}>{t}</h3>
                    <p className="mt-0.5 leading-relaxed text-[#525252]">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[17px] leading-relaxed text-[#404040]">
              More on tracking walks: <L href="/walking-tracker-app">walking tracker app</L>. More on food:{' '}
              <L href="/calorie-counter-app">calorie counter app</L>.
            </p>
          </div>
        </div>
      </section>

      <FaqSection faqs={FAQS} title="Walking for weight loss: questions" />

      <CtaBand
        title="Walk a little more, eat a little less."
        body="Track your walks and meals free in RepUp and watch the balance tip. No ads."
        cta="Track walks and food free"
      />
    </LandingShell>
  );
}
