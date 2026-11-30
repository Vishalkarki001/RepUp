import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { amountFor, foodPage } from '@/lib/food/pages';

/**
 * /weight-gain-diet-indian. Archetype "tiffin stack": the hero is a steel
 * tiffin carrier whose five tiers are the five meals of a ~2,800 kcal day,
 * with the day's total on the lid. Then the calorie-dense foods, the sample
 * day in full, small-appetite tricks and the training that turns it into muscle.
 * Accent: mango orange #ea580c / #c2410c on light steel #f3f5f7.
 * Numbers come from RepUp's food list (same as /calories/<slug>).
 * Main keywords: weight gain diet Indian, Indian diet plan for weight gain,
 * weight gain foods for skinny people, how to gain weight fast for skinny,
 * muscle gain diet Indian, healthy weight gain diet.
 */

const PATH = '/weight-gain-diet-indian';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Indian Weight Gain Diet Plan for Skinny People | RepUp',
  description:
    'Gain weight the healthy way on Indian food: a small calorie surplus, enough protein, calorie-dense foods and a sample day of about 2,800 kcal, with gym tips.',
  keywords: [
    'weight gain diet Indian',
    'Indian diet plan for weight gain',
    'weight gain foods for skinny people',
    'how to gain weight for skinny guys India',
    'muscle gain diet Indian veg',
    'healthy weight gain diet plan',
    'weight gain diet chart',
  ],
});

/** kcal and protein for `grams` of a RepUp food; undefined if the slug is missing. */
function amt(slug: string, grams: number) {
  const p = foodPage(slug);
  if (!p) return undefined;
  const v = amountFor(p, grams);
  return { slug, name: p.name, kcal: v.kcal, protein: v.protein, approx: p.food.approx };
}
const kc = (slug: string, grams: number, fallback: number) => amt(slug, grams)?.kcal ?? fallback;
const r1 = (n: number) => Math.round(n * 10) / 10;
const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

const FAQS: Faq[] = [
  {
    q: 'How many calories should I eat to gain weight?',
    a: 'About 250–500 kcal a day more than your maintenance calories. For many skinny young men that is somewhere around 2,500–3,000 kcal a day, and less for most women. Work out your own number with a calorie calculator, then adjust by your weekly weight.',
  },
  {
    q: 'How fast should I gain weight?',
    a: 'Around ¼ to ½ kg a week on the scale is a sensible pace for most people. Faster than that usually means more of the gain is fat. Compare weekly averages, because daily weight jumps with water and food.',
  },
  {
    q: 'What Indian foods help gain weight?',
    a: 'Calorie-dense everyday foods: full cream milk, bananas, peanuts and peanut butter, paneer, eggs, rice, paratha, dates, nuts, curd, and a little ghee on dal or roti. Shakes made with milk, banana and peanut butter are an easy way to add 500 kcal.',
  },
  {
    q: 'Will I gain fat or muscle?',
    a: 'Mostly muscle if you lift weights 3–4 times a week, eat enough protein (about 1.6 g per kg) and keep the surplus small. Without training, extra food turns mostly into fat. A little fat gain is normal while bulking.',
  },
  {
    q: 'I have no appetite. How do I eat more?',
    a: 'Drink some calories (milk, shakes, lassi), add ghee, peanut butter or nuts to food you already eat, eat every 3–4 hours, and don’t fill up on water or salad just before meals. If low appetite or weight loss has no clear reason, see a doctor.',
  },
  {
    q: 'Do I need weight gainer or protein powder?',
    a: 'No. A homemade banana and peanut butter shake with milk does the same job as a gainer, for less money. Whey is optional and only helps if you can’t reach your protein from food.',
  },
];

type Line = [slug: string, label: string, grams: number];

const DAY: { meal: string; time: string; items: Line[] }[] = [
  {
    meal: 'Breakfast',
    time: '8 am',
    items: [
      ['paneer-paratha', '1 paneer paratha', 130],
      ['curd-dahi', 'Curd, 1 katori', 150],
      ['banana', '1 banana', 100],
    ],
  },
  {
    meal: 'Banana shake',
    time: '11 am',
    items: [
      ['milk-full-cream', 'Full cream milk, 300 ml', 300],
      ['banana', '2 bananas', 200],
      ['peanut-butter', 'Peanut butter, 1 tbsp', 16],
      ['dates-khajoor', '2 dates', 16],
    ],
  },
  {
    meal: 'Lunch',
    time: '1:30 pm',
    items: [
      ['rice-white-cooked', 'Rice, 1 katori', 150],
      ['roti-chapati-plain', '2 roti', 80],
      ['rajma-curry', 'Rajma, 1 katori', 150],
      ['curd-dahi', 'Curd, 1 katori', 150],
      ['green-salad', 'Salad', 75],
    ],
  },
  {
    meal: 'Evening',
    time: '5 pm',
    items: [
      ['roasted-chana', 'Roasted chana, 1 handful', 30],
      ['peanuts', 'Peanuts, 1 handful', 30],
      ['chai-milk-sugar', 'Chai with sugar', 150],
    ],
  },
  {
    meal: 'Dinner',
    time: '8:30 pm',
    items: [
      ['roti-with-ghee', '2 roti with ghee', 88],
      ['paneer-bhurji', 'Paneer bhurji, 1 katori', 100],
      ['dal-tadka-dal-fry', 'Dal tadka, 1 katori', 150],
    ],
  },
];

/** Calorie-dense foods: [slug, serving, grams]. */
const DENSE: Line[] = [
  ['milk-full-cream', '1 glass (250 ml)', 250],
  ['mango-shake', '1 glass (250 ml)', 250],
  ['peanut-butter', '2 tbsp (32 g)', 32],
  ['peanuts', '1 handful (30 g)', 30],
  ['cashews', '1 handful (28 g)', 28],
  ['almonds', '1 handful (28 g)', 28],
  ['paneer', '100 g', 100],
  ['paneer-paratha', '1 paratha', 130],
  ['rice-white-cooked', '1 plate (250 g)', 250],
  ['egg-boiled', '2 eggs', 100],
  ['chicken-leg-thigh-cooked', '1 piece (100 g)', 100],
  ['oats-dry', '½ cup dry (40 g)', 40],
  ['dates-khajoor', '4 dates', 32],
  ['banana', '1 large', 120],
  ['chikoo', '1 chikoo', 100],
  ['raisins-kishmish', '2 tbsp', 20],
  ['ghee', '1 tsp', 5],
];

/** Small add-ons to what you already eat. */
const ADDONS: { what: string; slug: string; grams: number }[] = [
  { what: '1 tsp ghee on dal or roti', slug: 'ghee', grams: 5 },
  { what: '1 tbsp peanut butter on toast', slug: 'peanut-butter', grams: 16 },
  { what: '1 glass full cream milk at bedtime', slug: 'milk-full-cream', grams: 250 },
  { what: '1 handful peanuts with chai', slug: 'peanuts', grams: 30 },
  { what: '1 extra katori rice at lunch', slug: 'rice-white-cooked', grams: 150 },
  { what: '2 dates after a meal', slug: 'dates-khajoor', grams: 16 },
];

const muted = 'text-[#4b5563]';
const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#c2410c] uppercase';

function F({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link href={`/calories/${slug}`} className="font-medium underline decoration-[#ea580c]/35 underline-offset-4 hover:decoration-[#ea580c]">
      {children}
    </Link>
  );
}

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#c2410c] underline decoration-[#ea580c]/40 underline-offset-4 hover:decoration-[#c2410c]">
      {children}
    </Link>
  );
}

export default function WeightGainDietIndianPage() {
  const day = DAY.map((m) => {
    const items = m.items.flatMap(([slug, label, grams]) => {
      const a = amt(slug, grams);
      return a ? [{ ...a, label }] : [];
    });
    return { ...m, items, kcal: items.reduce((s, i) => s + i.kcal, 0), protein: r1(items.reduce((s, i) => s + i.protein, 0)) };
  });
  const total = day.reduce((s, m) => s + m.kcal, 0);
  const protein = Math.round(day.reduce((s, m) => s + m.protein, 0));

  const dense = DENSE.flatMap(([slug, serving, grams]) => {
    const a = amt(slug, grams);
    return a ? [{ ...a, serving }] : [];
  }).sort((a, b) => b.kcal - a.kcal);
  const maxKcal = Math.max(1, ...dense.map((d) => d.kcal));

  const addons = ADDONS.flatMap((a) => {
    const v = amt(a.slug, a.grams);
    return v ? [{ ...a, kcal: v.kcal }] : [];
  });

  const chickenDinner = ['roti-with-ghee:88', 'chicken-curry:150', 'dal-tadka-dal-fry:150'].map((x) => {
    const [s, g] = x.split(':');
    return amt(s, Number(g));
  });
  const chickenOk = chickenDinner.every(Boolean);
  const chickenKcal = chickenDinner.reduce((s, v) => s + (v?.kcal ?? 0), 0);
  const chickenProtein = Math.round(chickenDinner.reduce((s, v) => s + (v?.protein ?? 0), 0));

  return (
    <LandingShell
      path={PATH}
      className="bg-[#f3f5f7] text-[#111827]"
      jsonLd={[
        appLd('Free calorie and protein counter with Indian food and a build-muscle calorie target, plus a gym workout log in the same app.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Indian weight gain diet'),
      ]}
    >
      {/* Hero: tiffin stack */}
      <section className="relative overflow-hidden border-b border-[#e2e6ea]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 78% 40%, rgba(234,88,12,0.14), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#ea580c]"
          loginClass="text-[#374151] hover:text-[#111827]"
          ctaClass="bg-[#111827] text-white hover:bg-[#1f2937]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#ea580c]/25 bg-[#ffedd5] px-3 py-1 text-xs font-medium text-[#9a3412]">
              For skinny people · healthy gain, not junk
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              Indian <span className="text-[#ea580c]">weight gain</span> diet that builds muscle
            </h1>
            <p className={`max-w-xl text-lg leading-relaxed ${muted}`}>
              Eat a little more than you burn, get enough protein, and lift weights. Here are the Indian foods that make it easy, and a
              full day of about {fmt(Math.round(total / 50) * 50)} kcal.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={SIGNUP_HREF} className="rounded-xl bg-[#c2410c] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#ea580c]/25 hover:bg-[#9a3412]">
                Track my bulk free
              </Link>
              <a href="#day" className="rounded-xl border border-[#d1d5db] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#f9fafb]">
                See the sample day
              </a>
            </div>
          </div>

          <figure
            className="mx-auto flex w-full max-w-[320px] flex-col items-center"
            aria-label={`A five-tier tiffin, one tier per meal: ${day.map((m) => `${m.meal} ${m.kcal} kcal`).join(', ')}; total ${fmt(total)} kcal`}
          >
            {/* Handle and lid */}
            <div aria-hidden className="h-10 w-28 rounded-t-full border-[6px] border-b-0 border-[#9ca3af]" />
            <div aria-hidden className="relative -mt-1 flex h-9 w-[86%] items-center justify-center rounded-t-2xl bg-gradient-to-b from-[#e5e7eb] to-[#9ca3af] shadow">
              <span className="rounded-full bg-[#ea580c] px-3 py-0.5 text-xs font-bold text-white tabular-nums">
                {fmt(total)} kcal · {protein} g protein
              </span>
            </div>
            <ol aria-hidden className="flex w-full flex-col gap-1">
              {day.map((m) => (
                <li
                  key={m.meal}
                  className="flex h-[60px] items-center justify-between gap-3 rounded-xl border border-[#9ca3af] px-4 shadow-sm"
                  style={{ background: 'linear-gradient(180deg, #f9fafb 0%, #d1d5db 55%, #e5e7eb 100%)' }}
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-[#111827]">{m.meal}</span>
                    <span className="block text-xs text-[#4b5563]">{m.time}</span>
                  </span>
                  <span className="shrink-0 text-lg font-bold text-[#c2410c] tabular-nums">{fmt(m.kcal)}</span>
                </li>
              ))}
            </ol>
            <div aria-hidden className="h-2 w-[80%] rounded-b-xl bg-[#9ca3af]" />
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className={kick}>Short answer: how do you gain weight on an Indian diet?</h2>
        <p className="text-xl leading-relaxed sm:text-2xl">
          Eat about 250–500 kcal more than you burn every day, with about 1.6 g of protein per kg of body weight, and lift weights 3–4
          times a week. Add calorie-dense Indian foods like full cream milk, bananas, peanuts, paneer, eggs, rice and a little ghee,
          and check your weight once a week: aim for about ¼–½ kg a week.
        </p>
      </section>

      {/* Why skinny */}
      <section className="border-y border-[#e2e6ea] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The real reason</p>
          <h2 className={h2}>Why you’re not gaining (yet)</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['You eat less than you think', '“I eat a lot” often means one big meal. Log 3 normal days and look at the real total.'],
              ['Skipped meals', 'Skipping breakfast or eating late dinner cuts 400–600 kcal without you noticing.'],
              ['Small appetite', 'You feel full fast. Liquid calories and dense foods fix this better than bigger plates.'],
              ['High daily movement', 'Long walks, sports or a physical job burn more. You simply need more food.'],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-[#e2e6ea] bg-[#f9fafb] p-6">
                <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#ea580c]" />
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{d}</p>
              </li>
            ))}
          </ul>
          <div className={`mt-10 grid max-w-3xl gap-4 text-[17px] leading-relaxed ${muted}`}>
            <p>
              <b className="text-[#111827]">The surplus:</b> find your maintenance calories with the{' '}
              <L href="/calorie-calculator">calorie calculator</L> and eat about 250–500 kcal more. Bigger surpluses tend to add more
              fat than muscle.
            </p>
            <p>
              <b className="text-[#111827]">The protein:</b> about 1.6 g per kg of body weight a day suits most people who lift (about
              95 g at 60 kg). Get your number from the <L href="/protein-calculator">protein calculator</L>, and see{' '}
              <L href="/high-protein-vegetarian-indian-diet">veg protein sources</L> if you don’t eat meat or eggs.
            </p>
          </div>
        </div>
      </section>

      {/* Dense foods */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Calorie-dense foods</p>
        <h2 className={h2}>Indian foods that make gaining easier</h2>
        <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${muted}`}>
          Lots of calories in a small, easy-to-eat amount. Sorted by calories per serving.
        </p>
        <ul className="mt-10 divide-y divide-[#e5e7eb] overflow-hidden rounded-2xl border border-[#e2e6ea] bg-white">
          {dense.map((d) => (
            <li key={d.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3.5">
              <span className="min-w-0">
                <F slug={d.slug}>{d.name}</F>
                <span className={`block text-xs ${muted}`}>
                  {d.serving} · {d.protein} g protein
                </span>
              </span>
              <span className="text-right text-lg font-semibold tabular-nums">
                {d.approx ? '~' : ''}
                {fmt(d.kcal)} <span className={`text-xs font-normal ${muted}`}>kcal</span>
              </span>
              <span aria-hidden className="col-span-2 h-1.5 overflow-hidden rounded-full bg-[#f3f4f6]">
                <span className="block h-full rounded-full bg-[#fb923c]" style={{ width: `${(d.kcal / maxKcal) * 100}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <p className={`mt-4 text-sm ${muted}`}>
          Values from RepUp’s food list; ~ = home-made estimate. Ghee is useful in small amounts: a teaspoon or two a day, not a
          katori.
        </p>
      </section>

      {/* Sample day */}
      <section id="day" className="scroll-mt-8 border-y border-[#e2e6ea] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Sample day</p>
          <h2 className={h2}>
            A {fmt(Math.round(total / 50) * 50)} kcal Indian weight gain day
          </h2>
          <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${muted}`}>
            Five meals, about {protein} g of protein, nothing you can’t make at home. Eat less rice and roti if your target is lower, or
            add a glass of milk at bedtime (about {kc('milk-full-cream', 250, 215)} kcal) if it’s higher.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {day.map((m) => (
              <article key={m.meal} className="flex flex-col overflow-hidden rounded-2xl border border-[#d1d5db] bg-[#f9fafb]">
                <div className="border-b border-[#d1d5db] px-4 py-3" style={{ background: 'linear-gradient(180deg, #ffffff, #e5e7eb)' }}>
                  <h3 className="font-semibold">{m.meal}</h3>
                  <p className={`text-xs ${muted}`}>{m.time}</p>
                </div>
                <ul className="flex flex-col gap-2 px-4 py-4 text-[15px]">
                  {m.items.map((i) => (
                    <li key={i.slug} className="flex items-baseline justify-between gap-2">
                      <F slug={i.slug}>{i.label}</F>
                      <span className={`shrink-0 text-sm tabular-nums ${muted}`}>{i.kcal}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto flex justify-between border-t border-[#d1d5db] bg-white px-4 py-3 text-sm font-semibold tabular-nums">
                  <span className="text-[#c2410c]">{fmt(m.kcal)} kcal</span>
                  <span>{m.protein} g</span>
                </p>
              </article>
            ))}
          </div>
          {chickenOk && (
            <p className={`mt-6 max-w-3xl text-[15px] leading-relaxed ${muted}`}>
              <b className="text-[#111827]">Non-veg?</b> Swap the paneer bhurji at dinner for a katori of{' '}
              <F slug="chicken-curry">chicken curry</F>: about {fmt(chickenKcal)} kcal and {chickenProtein} g protein for the meal. Add
              2 <F slug="egg-boiled">boiled eggs</F> to breakfast for another 12–13 g.
            </p>
          )}
        </div>
      </section>

      {/* Appetite + add-ons */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <p className={kick}>Small appetite?</p>
            <h2 className={h2}>How to eat more without stuffing yourself</h2>
            <ul className="mt-8 flex flex-col gap-3 text-[16px] leading-relaxed text-[#374151]">
              {[
                'Drink some calories: milk, banana shake, lassi. Liquids fill you less than solid food.',
                'Eat every 3–4 hours: five smaller meals are easier than three huge ones.',
                'Add fat to what you already eat: ghee on dal, peanut butter on toast, nuts in poha.',
                'Don’t drink lots of water or eat a big salad just before a meal.',
                'Keep easy snacks around: peanuts, chana, dates, bananas.',
                'Same breakfast every day is fine. Fewer decisions, fewer skipped meals.',
              ].map((tip) => (
                <li key={tip} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-2.5 shrink-0 rounded-full bg-[#ea580c]" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={kick}>Easy add-ons</p>
            <h2 className={h2}>Small add-ons, no new meal</h2>
            <ul className="mt-8 flex flex-col gap-3">
              {addons.map((a) => (
                <li key={a.what} className="flex items-center justify-between gap-3 rounded-2xl border border-[#e2e6ea] bg-white px-4 py-3.5 text-[15px]">
                  <F slug={a.slug}>{a.what}</F>
                  <span className="shrink-0 rounded-full bg-[#ffedd5] px-3 py-1 font-semibold text-[#9a3412] tabular-nums">+{a.kcal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Training + weekly weight */}
      <section className="bg-[#111827] text-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="mb-3 text-sm font-semibold tracking-wide text-[#fb923c] uppercase">Food + gym</p>
          <h2 className={h2}>Extra food becomes muscle only if you train</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              [
                'Lift 3–4 days a week',
                <>
                  Full body or upper/lower with squats, presses, rows and deadlifts. New to the gym? Start with the{' '}
                  <Link href="/beginner-gym-workout-plan" className="font-medium text-[#fdba74] underline underline-offset-4">
                    beginner gym workout plan
                  </Link>
                  .
                </>,
              ],
              [
                'Add weight slowly',
                <>
                  A little more weight or one more rep each week is what tells your body to grow. Log it in the{' '}
                  <Link href="/muscle-gain-workout-log" className="font-medium text-[#fdba74] underline underline-offset-4">
                    muscle gain workout log
                  </Link>
                  .
                </>,
              ],
              [
                'Weigh in weekly',
                'Weigh 2–3 mornings a week and compare weekly averages. No change after 2 weeks? Add about 200 kcal a day. Gaining more than ½ kg a week? Trim a little.',
              ],
            ].map(([t, d]) => (
              <div key={String(t)} className="rounded-2xl border border-white/10 bg-[#1f2937] p-6">
                <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#fb923c]" />
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-white/60">
            Health note: if you are underweight without a clear reason, are losing weight without trying, have very low appetite,
            thyroid or digestive problems, diabetes, or a history of eating disorders, see a doctor first. Teenagers should get advice
            for their age.
          </p>
        </div>
      </section>

      {/* In RepUp */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
        <div className="flex justify-center">
          <PhoneMock screen="food" theme="light" />
        </div>
        <div>
          <p className={kick}>Track it in RepUp (Food mode)</p>
          <h2 className={h2}>Know if you really ate enough today</h2>
          <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
            Most skinny people under-eat without knowing it. RepUp shows calories and protein left for the day, free and with no ads,
            and your workouts live in the same app.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[
              ['Build-muscle target', 'RepUp works out maintenance and a build-muscle target from your details, or type your own.'],
              ['Indian servings', 'Paratha, katori, glass, handful. Hindi names like doodh and kela work too.'],
              ['Body weight chart', 'Log your weight and see the trend; a weekly weigh-in reminder helps.'],
              ['Workout mode', 'Log sets, reps and kg with last time shown, for steady progressive overload.'],
            ].map(([t, d]) => (
              <li key={t}>
                <h3 className="font-semibold">{t}</h3>
                <p className={`mt-1 text-[15px] leading-relaxed ${muted}`}>{d}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 text-[15px] leading-relaxed ${muted}`}>
            RepUp doesn’t make meal plans; the day above is a guide. Need breakfast ideas? See{' '}
            <L href="/protein-rich-indian-breakfast">protein-rich Indian breakfasts</L>.
          </p>
        </div>
      </section>

      <div className="border-t border-[#e2e6ea] bg-[#fafaf9]">
        <FaqSection faqs={FAQS} title="Indian weight gain diet: questions" />
        <CtaBand title="Eat enough. Lift. Watch the scale move." body="Free calorie, protein and workout tracker with Indian food. No ads." cta="Start tracking free" />
      </div>
    </LandingShell>
  );
}
