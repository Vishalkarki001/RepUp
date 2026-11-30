import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { amountFor, foodPage } from '@/lib/food/pages';

/**
 * /indian-diet-plan-for-weight-loss. Archetype "thali plate": the hero is a
 * steel thali seen from above (katoris of dal, sabzi and curd, two rotis,
 * salad) with kcal on each part; the page then serves three sample days.
 * Accent: tomato red #e11d48 / #be123c on warm off-white #fff8f6.
 * RepUp has NO meal plans in the app: the plan is a website guide; the app
 * only tracks what you eat. Numbers come from RepUp's food list.
 * Main keywords: Indian diet plan for weight loss, 1500 calorie Indian diet,
 * Indian diet chart for weight loss, weight loss meal plan Indian, veg diet
 * plan for weight loss.
 */

const PATH = '/indian-diet-plan-for-weight-loss';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Indian Diet Plan for Weight Loss: 3 Sample Days | RepUp',
  description:
    'A simple Indian diet plan for weight loss: three sample days around 1,500 kcal with kcal and protein for every meal, smart swaps and portion tips.',
  keywords: [
    'Indian diet plan for weight loss',
    '1500 calorie Indian diet plan',
    'Indian diet chart for weight loss',
    'weight loss diet plan Indian veg',
    'Indian meal plan for weight loss',
    'diet plan for weight loss for female Indian',
    'South Indian diet plan for weight loss',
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
    q: 'How many calories should I eat to lose weight?',
    a: 'Roughly 500 kcal a day below your maintenance calories, which for many adults lands somewhere around 1,400–1,900 kcal. Your number depends on your age, height, weight and activity, so work it out with a calorie calculator instead of copying someone else’s.',
  },
  {
    q: 'How fast will I lose weight on a 1,500 kcal Indian diet?',
    a: 'A daily deficit of about 500 kcal often leads to around ½ kg a week, but it varies from person to person. The scale also moves with water and salt, so judge the trend over 2–4 weeks, not day to day.',
  },
  {
    q: 'Can I eat rice and roti while losing weight?',
    a: 'Yes. Weight loss comes from total calories, not from cutting rice or roti completely. Keep the portion steady, like 1 katori of rice or 2 roti per meal, and fill the rest of the plate with sabzi, dal and salad.',
  },
  {
    q: 'Is this diet plan okay for diabetes, thyroid or PCOS?',
    a: 'This is a general plan for healthy adults. If you have diabetes, a thyroid problem, PCOS, kidney disease, are pregnant or breastfeeding, or take regular medicine, follow the plan your doctor or a registered dietitian gives you.',
  },
  {
    q: 'Does RepUp give me a meal plan?',
    a: 'No. RepUp does not create meal plans. The sample days on this page are a guide. RepUp’s Food mode tracks what you actually eat against your calorie and protein target, with Indian servings.',
  },
  {
    q: 'Do I need to exercise too?',
    a: 'You can lose weight with diet alone, but exercise helps: strength training helps you keep muscle while you lose fat, and walking or running burns extra calories. Both are good for health beyond the scale.',
  },
];

type Day = { key: string; title: string; style: string; meals: { meal: string; items: [string, string, number][] }[] };

const DAYS: Day[] = [
  {
    key: 'A',
    title: 'North Indian veg',
    style: 'Roti, dal, paneer',
    meals: [
      { meal: 'Breakfast', items: [['moong-dal-chilla', '2 moong dal chilla', 120], ['curd-dahi', 'Curd, ⅔ katori', 100]] },
      {
        meal: 'Lunch',
        items: [
          ['roti-chapati-plain', '2 roti', 80],
          ['dal-plain-cooked', 'Dal, 1 katori', 150],
          ['mixed-veg-sabzi', 'Mixed veg sabzi, 1 katori', 150],
          ['green-salad', 'Salad, 1 plate', 100],
        ],
      },
      { meal: 'Evening', items: [['roasted-chana', 'Roasted chana, 1 handful', 30], ['chai-milk-no-sugar', 'Chai, no sugar', 150], ['apple', '1 apple', 180]] },
      {
        meal: 'Dinner',
        items: [
          ['roti-chapati-plain', '2 roti', 80],
          ['palak-paneer', 'Palak paneer, 1 katori', 150],
          ['green-salad', 'Salad, 1 plate', 100],
        ],
      },
    ],
  },
  {
    key: 'B',
    title: 'Mixed, with chicken',
    style: 'Poha, rajma-rice, chicken',
    meals: [
      { meal: 'Breakfast', items: [['poha', 'Poha, 1 plate', 180], ['curd-dahi', 'Curd, ⅔ katori', 100]] },
      {
        meal: 'Lunch',
        items: [
          ['rice-white-cooked', 'Rice, 1 katori', 150],
          ['rajma-curry', 'Rajma, 1 katori', 150],
          ['green-salad', 'Salad, 1 plate', 100],
          ['chaas-buttermilk', 'Chaas, 1 glass', 250],
        ],
      },
      { meal: 'Evening', items: [['guava', '1 guava', 100], ['almonds', '10 almonds', 12], ['chai-milk-no-sugar', 'Chai, no sugar', 150]] },
      {
        meal: 'Dinner',
        items: [
          ['roti-chapati-plain', '2 roti', 80],
          ['chicken-curry', 'Chicken curry, 1 katori', 150],
          ['lauki-sabzi', 'Lauki sabzi, 1 katori', 150],
        ],
      },
    ],
  },
  {
    key: 'C',
    title: 'South Indian, with egg',
    style: 'Idli, sambar-rice, omelette',
    meals: [
      { meal: 'Breakfast', items: [['idli', '3 idli', 120], ['sambar', 'Sambar, 1 katori', 150], ['coconut-chutney', 'Coconut chutney, 1 tbsp', 15]] },
      {
        meal: 'Lunch',
        items: [
          ['rice-white-cooked', 'Rice, 1 katori', 150],
          ['sambar', 'Sambar, 1 katori', 150],
          ['cabbage-sabzi', 'Cabbage poriyal, 1 katori', 150],
          ['curd-dahi', 'Curd, 1 katori', 150],
        ],
      },
      { meal: 'Evening', items: [['sprouts-moong', 'Sprouts, 1 katori', 100], ['chaas-buttermilk', 'Buttermilk, 1 glass', 250], ['papaya', 'Papaya, 1 katori', 150]] },
      {
        meal: 'Dinner',
        items: [
          ['omelette', '2-egg omelette', 120],
          ['roti-chapati-plain', '2 roti', 80],
          ['green-salad', 'Salad, 1 plate', 100],
        ],
      },
    ],
  },
];

/** The hero thali (one lunch): [slug, short label, grams]. */
const THALI: Record<'dal' | 'sabzi' | 'curd' | 'roti' | 'salad', [string, string, number]> = {
  dal: ['dal-plain-cooked', 'Dal', 150],
  sabzi: ['mixed-veg-sabzi', 'Sabzi', 150],
  curd: ['curd-dahi', 'Curd', 100],
  roti: ['roti-chapati-plain', '2 roti', 80],
  salad: ['green-salad', 'Salad', 100],
};

/** Swaps: [from slug, from text, grams] → [to slug, to text, grams]. */
const SWAPS: [[string, string, number], [string, string, number]][] = [
  [['paratha-plain', '2 plain paratha', 160], ['roti-chapati-plain', '2 roti', 80]],
  [['puri', '4 puri', 100], ['roti-chapati-plain', '2 roti', 80]],
  [['butter-chicken', 'Butter chicken, 1 katori', 150], ['chicken-curry', 'Chicken curry, 1 katori', 150]],
  [['paneer-butter-masala', 'Paneer butter masala, 1 katori', 150], ['palak-paneer', 'Palak paneer, 1 katori', 150]],
  [['lassi-sweet', 'Sweet lassi, 1 glass', 250], ['chaas-buttermilk', 'Chaas, 1 glass', 250]],
  [['samosa', '1 samosa', 80], ['roasted-chana', 'Roasted chana, 1 handful', 30]],
  [['cola-soft-drink', 'Cola, 1 can', 330], ['nimbu-pani-with-sugar', 'Nimbu pani, 1 glass', 250]],
  [['gulab-jamun', '2 gulab jamun', 80], ['apple', '1 apple', 180]],
  [['chai-milk-sugar', '3 cups chai with sugar', 450], ['chai-milk-no-sugar', '3 cups chai, no sugar', 450]],
];

const muted = 'text-[#5c4a4a]';
const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#be123c] uppercase';

function F({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link href={`/calories/${slug}`} className="underline decoration-[#e11d48]/30 underline-offset-4 hover:decoration-[#e11d48]">
      {children}
    </Link>
  );
}

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#be123c] underline decoration-[#e11d48]/40 underline-offset-4 hover:decoration-[#be123c]">
      {children}
    </Link>
  );
}

/** A katori seen from above with its label and kcal. */
function Katori({ className, label, kcal, fill }: { className: string; label: string; kcal?: number; fill: string }) {
  return (
    <span
      className={`absolute flex aspect-square w-[30%] flex-col items-center justify-center rounded-full border-[5px] border-[#d4d4d8] text-center shadow-md shadow-black/10 ${className}`}
      style={{ background: fill }}
    >
      <span className="text-[11px] font-bold sm:text-xs">{label}</span>
      {kcal !== undefined && <span className="text-[10px] font-semibold tabular-nums opacity-80 sm:text-[11px]">~{kcal}</span>}
    </span>
  );
}

export default function IndianDietPlanForWeightLossPage() {
  const days = DAYS.map((d) => {
    const meals = d.meals.map((m) => {
      const items = m.items.flatMap(([slug, label, grams]) => {
        const a = amt(slug, grams);
        return a ? [{ ...a, label }] : [];
      });
      return { meal: m.meal, items, kcal: items.reduce((s, i) => s + i.kcal, 0), protein: r1(items.reduce((s, i) => s + i.protein, 0)) };
    });
    return { ...d, meals, kcal: meals.reduce((s, m) => s + m.kcal, 0), protein: Math.round(meals.reduce((s, m) => s + m.protein, 0)) };
  });

  const t = Object.fromEntries(Object.entries(THALI).map(([k, [slug, , grams]]) => [k, amt(slug, grams)?.kcal])) as Record<keyof typeof THALI, number | undefined>;
  const thaliTotal = Object.values(t).reduce<number>((s, v) => s + (v ?? 0), 0);

  const swaps = SWAPS.flatMap(([[fs, ft, fg], [ts, tt, tg]]) => {
    const a = amt(fs, fg);
    const b = amt(ts, tg);
    return a && b ? [{ from: { ...a, label: ft }, to: { ...b, label: tt }, saved: a.kcal - b.kcal }] : [];
  });

  return (
    <LandingShell
      path={PATH}
      className="bg-[#fff8f6] text-[#1f1416]"
      jsonLd={[
        appLd('Free calorie counter for Indian food: track roti, dal, rice and sabzi against a weight-loss calorie target, with protein and macros.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Indian diet plan for weight loss'),
      ]}
    >
      {/* Hero: thali */}
      <section className="relative overflow-hidden border-b border-[#f6dcd6]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 78% 40%, rgba(225,29,72,0.12), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#e11d48]"
          loginClass="text-[#4a3b3d] hover:text-[#1f1416]"
          ctaClass="bg-[#1f1416] text-white hover:bg-[#3a2a2c]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#e11d48]/25 bg-[#ffe4e6] px-3 py-1 text-xs font-medium text-[#9f1239]">
              ~1,500 kcal a day · normal ghar ka khana
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              Indian diet plan for <span className="text-[#e11d48]">weight loss</span>
            </h1>
            <p className={`max-w-xl text-lg leading-relaxed ${muted}`}>
              Three sample days of everyday Indian food (North Indian, mixed with chicken, and South Indian) with calories and protein
              for every meal. No special foods, no skipping roti.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={SIGNUP_HREF} className="rounded-xl bg-[#e11d48] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#e11d48]/25 hover:bg-[#be123c]">
                Track my meals free
              </Link>
              <a href="#days" className="rounded-xl border border-[#e7cfcb] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#fff1ee]">
                See the 3 days
              </a>
            </div>
          </div>

          <figure className="mx-auto flex w-full max-w-[360px] flex-col items-center gap-4">
            <div
              className="relative aspect-square w-full rounded-full border-[10px] border-[#e4e4e7] shadow-2xl shadow-[#9f1239]/15"
              style={{ background: 'radial-gradient(circle at 40% 35%, #fafafa 0%, #e4e4e7 70%, #d4d4d8 100%)' }}
              role="img"
              aria-label={`A lunch thali from above: 2 roti, dal, sabzi, curd and salad, about ${fmt(thaliTotal)} kcal`}
            >
              <span aria-hidden>
                <Katori className="top-[7%] left-[13%] text-[#713f12]" label="Dal" kcal={t.dal} fill="radial-gradient(circle, #facc15 0%, #eab308 70%)" />
                <Katori className="top-[7%] right-[13%] text-[#14532d]" label="Sabzi" kcal={t.sabzi} fill="radial-gradient(circle, #a3e635 0%, #65a30d 75%)" />
                <Katori className="top-[37%] right-[3%] text-[#44403c]" label="Curd" kcal={t.curd} fill="radial-gradient(circle, #ffffff 0%, #f5f5f4 75%)" />
                {/* Rotis */}
                <span className="absolute bottom-[12%] left-[10%] aspect-square w-[40%] rounded-full border-2 border-[#b45309]/40 bg-[#f5d9a6] shadow" />
                <span className="absolute bottom-[18%] left-[18%] flex aspect-square w-[40%] flex-col items-center justify-center rounded-full border-2 border-[#b45309]/40 bg-[#f3d29a] text-[#78350f] shadow">
                  <span className="text-[11px] font-bold sm:text-xs">2 roti</span>
                  {t.roti !== undefined && <span className="text-[10px] font-semibold tabular-nums sm:text-[11px]">~{t.roti}</span>}
                </span>
                {/* Salad */}
                <span className="absolute right-[14%] bottom-[9%] flex aspect-square w-[26%] flex-col items-center justify-center rounded-full bg-[#dcfce7] text-[#166534]">
                  <span className="absolute top-[18%] left-[20%] h-[22%] w-[40%] rounded-full bg-[#ef4444]/80" />
                  <span className="absolute right-[16%] bottom-[22%] h-[22%] w-[36%] rounded-full bg-[#86efac]" />
                  <span className="relative text-[11px] font-bold">Salad</span>
                </span>
              </span>
            </div>
            <figcaption className="rounded-full bg-[#1f1416] px-4 py-2 text-sm font-semibold text-white tabular-nums">
              This lunch: about {fmt(thaliTotal)} kcal
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className={kick}>Short answer: what is a good Indian diet plan for weight loss?</h2>
        <p className="text-xl leading-relaxed sm:text-2xl">
          Eat your normal Indian meals in measured portions, about 500 kcal below your maintenance: for many people that’s around
          1,500–1,800 kcal a day. Fill half the plate with sabzi and salad, keep 2 roti or 1 katori rice per meal, add dal, paneer,
          curd, eggs or chicken for protein, and cut fried snacks, sweets and sugary drinks.
        </p>
      </section>

      {/* Deficit */}
      <section className="border-y border-[#f6dcd6] bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
          <div>
            <p className={kick}>Why it works</p>
            <h2 className={h2}>Weight loss is a calorie deficit, in any cuisine</h2>
            <div className={`mt-5 flex flex-col gap-4 text-[17px] leading-relaxed ${muted}`}>
              <p>
                Your body burns a certain number of calories a day (your maintenance). Eat a bit less than that, and it uses stored fat
                to make up the gap. No food is “fattening” on its own; too much of anything is.
              </p>
              <p>
                A gap of about 500 kcal a day often leads to around <b className="text-[#1f1416]">½ kg a week</b>, though everyone is
                different and the scale jumps with water and salt. Slow and steady is easier to keep up than a crash diet.
              </p>
              <p>
                Find your own maintenance and target with the free <L href="/calorie-calculator">calorie calculator</L>. If you go much
                below about 1,200 kcal, do it only with a doctor or dietitian.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-3" role="img" aria-label="Example: maintenance 2,100 kcal, eat 1,600 kcal, deficit 500 kcal a day, about half a kilo a week">
            {[
              ['Maintenance (example)', 2100, 'bg-[#e4e4e7] text-[#27272a]'],
              ['You eat', 1600, 'bg-[#e11d48] text-white'],
            ].map(([label, n, cls]) => (
              <div key={String(label)} aria-hidden>
                <p className={`mb-1 text-sm font-medium ${muted}`}>{label}</p>
                <div className={`flex h-12 items-center justify-end rounded-xl px-4 font-semibold tabular-nums ${cls}`} style={{ width: `${(Number(n) / 2100) * 100}%` }}>
                  {fmt(Number(n))} kcal
                </div>
              </div>
            ))}
            <p className="mt-2 rounded-xl border border-dashed border-[#e11d48]/50 bg-[#fff1f2] px-4 py-3 text-[15px] text-[#9f1239]" aria-hidden>
              500 kcal less a day → around ½ kg a week (it varies)
            </p>
          </div>
        </div>
      </section>

      {/* Plate rule */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>The plate rule</p>
        <h2 className={h2}>Build every lunch and dinner the same way</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['½ plate: sabzi and salad', 'Lauki, bhindi, cabbage, beans, palak, cucumber, tomato. Lots of food, few calories.'],
            ['¼ plate: protein', 'Dal, rajma, chole, paneer, curd, eggs, chicken or fish. Keeps you full and protects muscle.'],
            ['¼ plate: roti or rice', '2 medium roti or 1 katori rice. Not zero, not unlimited.'],
            ['On the side', 'A katori of curd or a glass of chaas. Go easy on pickle, papad and extra ghee.'],
          ].map(([title, d], i) => (
            <li key={title} className="rounded-2xl border border-[#f6dcd6] bg-white p-6">
              <span aria-hidden className="mb-4 flex size-10 items-center justify-center rounded-full bg-[#ffe4e6] text-sm font-bold text-[#be123c]">
                {['½', '¼', '¼', '+'][i]}
              </span>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Three days */}
      <section id="days" className="scroll-mt-8 border-y border-[#f6dcd6] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Sample plan</p>
          <h2 className={h2}>Three sample days, about 1,500 kcal each</h2>
          <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${muted}`}>
            Pick the day that looks like your kitchen, or rotate them. Need more (say 1,700–1,800 kcal)? Add one roti (about{' '}
            {kc('roti-chapati-plain', 40, 106)} kcal) or a katori of rice (about {kc('rice-white-cooked', 150, 195)} kcal) to lunch.
          </p>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {days.map((d) => (
              <article key={d.key} className="flex flex-col overflow-hidden rounded-3xl border border-[#f6dcd6] bg-[#fff8f6]">
                <div className="flex items-center gap-4 border-b border-[#f6dcd6] bg-white px-5 py-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-[#e4e4e7] bg-[#e11d48] text-xl font-black text-white">
                    {d.key}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold">Day {d.key}: {d.title}</h3>
                    <p className={`text-sm ${muted}`}>{d.style}</p>
                  </div>
                </div>
                <div className="flex flex-col divide-y divide-[#f6dcd6]">
                  {d.meals.map((m) => (
                    <div key={m.meal} className="px-5 py-4">
                      <p className="flex items-baseline justify-between gap-2 text-xs font-semibold tracking-wide text-[#be123c] uppercase">
                        {m.meal}
                        <span className={`font-medium tracking-normal normal-case tabular-nums ${muted}`}>
                          ~{fmt(m.kcal)} kcal · {m.protein} g protein
                        </span>
                      </p>
                      <ul className="mt-2 flex flex-col gap-1 text-[15px]">
                        {m.items.map((i) => (
                          <li key={i.slug} className="flex items-baseline justify-between gap-3">
                            <F slug={i.slug}>{i.label}</F>
                            <span className={`shrink-0 text-sm tabular-nums ${muted}`}>{i.kcal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-auto flex justify-between bg-[#1f1416] px-5 py-3.5 font-semibold text-white tabular-nums">
                  <span>Day total</span>
                  <span>
                    ~{fmt(d.kcal)} kcal · {d.protein} g
                  </span>
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid max-w-3xl gap-3 text-[15px] leading-relaxed text-[#4a3b3d]">
            <p>
              Each day gives roughly 55–65 g of protein. If you lift weights or want more, add a katori of curd, a glass of milk, 2
              boiled eggs or some paneer, and check your number with the <L href="/protein-calculator">protein calculator</L>.
            </p>
            <p>
              Hungry between meals? Pick from these <L href="/healthy-indian-snacks-for-weight-loss">healthy Indian snacks</L>.
              Home-cooked numbers are estimates (normal oil); learn to adjust them in{' '}
              <L href="/how-to-count-calories-indian-food">how to count calories in Indian food</L>.
            </p>
          </div>
        </div>
      </section>

      {/* Swaps */}
      <section className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Smart swaps</p>
        <h2 className={h2}>Small swaps that save calories every day</h2>
        <ul className="mt-10 flex flex-col gap-3">
          {swaps.map((s) => (
            <li key={s.from.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-2xl border border-[#f6dcd6] bg-white px-4 py-3.5 sm:grid-cols-[1fr_auto_1fr_auto]">
              <span className="min-w-0 text-[15px]">
                <F slug={s.from.slug}>{s.from.label}</F> <span className={`tabular-nums ${muted}`}>({fmt(s.from.kcal)})</span>
              </span>
              <span aria-hidden className="hidden text-[#e11d48] sm:block">
                →
              </span>
              <span className="col-start-1 min-w-0 text-[15px] sm:col-start-auto">
                <span className="text-[#e11d48] sm:hidden">→ </span>
                <F slug={s.to.slug}>{s.to.label}</F> <span className={`tabular-nums ${muted}`}>({fmt(s.to.kcal)})</span>
              </span>
              <span className="col-start-2 row-span-2 row-start-1 shrink-0 rounded-full bg-[#ffe4e6] px-3 py-1 text-sm font-semibold text-[#9f1239] tabular-nums sm:col-start-auto sm:row-span-1 sm:row-start-auto">
                −{fmt(s.saved)} kcal
              </span>
            </li>
          ))}
        </ul>
        <p className={`mt-4 text-sm ${muted}`}>kcal from RepUp’s food list; home-cooked dishes are typical recipes.</p>
      </section>

      {/* Portion tips + safety */}
      <section className="border-y border-[#f6dcd6] bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.2fr_1fr] [&>*]:min-w-0">
          <div>
            <p className={kick}>Portion tips</p>
            <h2 className={h2}>Make the plan easy to follow</h2>
            <ul className="mt-8 flex flex-col gap-3 text-[16px] leading-relaxed text-[#4a3b3d]">
              {[
                'Serve once onto your plate; don’t eat from the kadhai or keep refilling.',
                'Use the same katori every day so “1 katori” always means the same amount.',
                'Measure the oil for cooking with a spoon; 1 tsp per katori of sabzi is plenty.',
                'Drink water through the day; chaas and nimbu pani without sugar are good too.',
                'Plan for weekends and functions: eat normally, then go back to the plan next meal.',
                'Sleep 7–8 hours and walk daily; both make hunger easier to manage.',
              ].map((tip) => (
                <li key={tip} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-2.5 shrink-0 rounded-full bg-[#e11d48]" />
                  {tip}
                </li>
              ))}
            </ul>
            <p className={`mt-6 text-[15px] leading-relaxed ${muted}`}>
              Pair the plan with movement: log workouts with the <L href="/weight-loss-workout-tracker">weight loss workout tracker</L>{' '}
              or start <L href="/running-for-weight-loss">running for weight loss</L>.
            </p>
          </div>
          <aside className="h-fit rounded-3xl border border-[#fecdd3] bg-[#fff1f2] p-6 text-[15px] leading-relaxed text-[#4c0519]">
            <p className="mb-2 text-lg font-semibold">Not for medical diets</p>
            <p>
              This plan is general information for healthy adults. If you have diabetes, a thyroid problem, PCOS, high blood pressure,
              kidney disease, an eating disorder, take regular medicine, or are pregnant or breastfeeding, please follow a plan from
              your doctor or a registered dietitian.
            </p>
            <p className="mt-3">Teenagers and older adults also need a plan made for them.</p>
          </aside>
        </div>
      </section>

      {/* In RepUp */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
        <div className="flex justify-center">
          <PhoneMock screen="food" theme="light" />
        </div>
        <div>
          <p className={kick}>Track it in RepUp (Food mode)</p>
          <h2 className={h2}>The plan is here. The tracking is in the app.</h2>
          <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
            RepUp doesn’t make meal plans for you. What it does: track what you actually eat against a weight-loss target, free and
            with no ads.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[
              ['A lose-fat target', 'RepUp works out maintenance and a lose-fat target (about ½ kg a week), or type your own.'],
              ['Indian servings', 'Log 2 roti, 1 katori dal, 1 plate poha. Hindi names work in search.'],
              ['Same meal as yesterday', 'Repeating Day A? Copy a meal in one tap.'],
              ['Progress', 'Calories by day, days on target, your streak and a body weight chart.'],
            ].map(([title, d]) => (
              <li key={title}>
                <h3 className="font-semibold">{title}</h3>
                <p className={`mt-1 text-[15px] leading-relaxed ${muted}`}>{d}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 text-[15px] leading-relaxed ${muted}`}>
            Home-cooked food is shown as an estimate (~). More about the app on the <L href="/calorie-counter-app">calorie counter app</L>{' '}
            page.
          </p>
        </div>
      </section>

      <div className="border-t border-[#f6dcd6] bg-[#fafaf9]">
        <FaqSection faqs={FAQS} title="Indian weight loss diet: questions" />
        <CtaBand title="Eat your normal thali. Just count it." body="Free calorie counter with Indian food and a weight-loss target. No ads." cta="Start counting free" />
      </div>
    </LandingShell>
  );
}
