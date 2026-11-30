import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { amountFor, foodPage } from '@/lib/food/pages';

/**
 * /high-protein-vegetarian-indian-diet. Archetype "grocery receipt": the hero is
 * a kirana-style printed bill whose lines are one vegetarian day of food and
 * whose total is grams of protein. Then the protein list, meal anchors and the
 * day meal by meal. Accent: leaf green #15803d / #22c55e on soft sage #f5f9f3.
 * Numbers come from RepUp's food list (same as /calories/<slug>).
 * Main keywords: high protein vegetarian Indian diet, veg protein sources India,
 * vegetarian protein foods, 100 g protein vegetarian diet, protein for vegetarians.
 */

const PATH = '/high-protein-vegetarian-indian-diet';

export const metadata = landingMetadata({
  path: PATH,
  title: 'High Protein Vegetarian Indian Diet: 100 g a Day | RepUp',
  description:
    'Get 100–120 g protein a day as an Indian vegetarian: paneer, dal, soya chunks, curd, chana and more with grams per serving, plus a full sample day.',
  keywords: [
    'high protein vegetarian Indian diet',
    'veg protein sources India',
    'vegetarian protein foods Indian',
    '100 g protein vegetarian diet',
    'high protein veg diet plan',
    'protein for vegetarians India',
    'how to get protein as a vegetarian',
  ],
});

/** kcal and protein for `grams` of a RepUp food; undefined if the slug is missing. */
function amt(slug: string, grams: number) {
  const p = foodPage(slug);
  if (!p) return undefined;
  const v = amountFor(p, grams);
  return { slug, name: p.name, kcal: v.kcal, protein: v.protein, approx: p.food.approx };
}
const r1 = (n: number) => Math.round(n * 10) / 10;
const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

const FAQS: Faq[] = [
  {
    q: 'Can a vegetarian Indian diet give 100 g of protein a day?',
    a: 'Yes. With a protein food in every meal (paneer, dal, soya chunks, curd or Greek yogurt, chana) plus milk or roasted chana as snacks, 100 g is reachable without powder. The sample day on this page gets close to 100 g from home food.',
  },
  {
    q: 'What is the highest protein vegetarian food in India?',
    a: 'Per serving, soya chunks lead: a handful (25 g dry) has about 13 g of protein. Low-fat paneer, regular paneer, tofu and Greek yogurt are next, then dal, chana, rajma and milk.',
  },
  {
    q: 'Is dal enough protein?',
    a: 'Dal helps but is not enough alone: one katori of plain cooked dal has about 9 g of protein. Pair it with curd, paneer or soya in the same meal, and eat it with roti or rice, which adds a little more.',
  },
  {
    q: 'Is whey protein vegetarian?',
    a: 'Whey comes from milk, so it is vegetarian (not vegan). It is optional: one scoop adds about 20–25 g of protein when food falls short. Check the label of your brand.',
  },
  {
    q: 'Will eating a lot of paneer and peanuts make me gain fat?',
    a: 'Only if your total calories go above your need. Paneer and peanuts are high in fat, so they add calories fast. For fat loss, lean on low-fat paneer, Greek yogurt, soya chunks, dal and toned milk, and keep peanuts to a small handful.',
  },
  {
    q: 'How much protein do I need as a vegetarian?',
    a: 'The same as anyone else. If you lift weights, about 1.6 g per kg of body weight works for most people (about 110 g at 70 kg). If you don’t train, about 0.8 g per kg covers your basic need. Use the protein calculator for your number.',
  },
];

/** Protein list: [slug, serving text, grams]. */
const SOURCES: [string, string, number][] = [
  ['soya-chunks-dry', '1 handful dry (25 g)', 25],
  ['paneer-low-fat', '100 g', 100],
  ['paneer', '100 g', 100],
  ['tofu-firm', '100 g', 100],
  ['greek-yogurt-plain-low-fat', '1 cup (100 g)', 100],
  ['whey-protein-1-scoop', '1 scoop (30 g)', 30],
  ['paneer-bhurji', '1 katori (100 g)', 100],
  ['kidney-beans-boiled', '1 katori boiled (100 g)', 100],
  ['chickpeas-boiled', '1 katori boiled (100 g)', 100],
  ['dal-plain-cooked', '1 katori (150 g)', 150],
  ['black-chana-boiled', '1 katori boiled (100 g)', 100],
  ['peanuts', '1 handful (30 g)', 30],
  ['milk-toned', '1 glass (250 ml)', 250],
  ['sprouts-moong', '1 katori (100 g)', 100],
  ['roasted-chana', '1 handful (30 g)', 30],
  ['moong-dal-chilla', '1 chilla (60 g)', 60],
  ['curd-dahi', '1 katori (150 g)', 150],
  ['roti-chapati-plain', '2 roti (80 g)', 80],
  ['green-peas-boiled', '1 katori (100 g)', 100],
  ['pumpkin-seeds', '1 tbsp (10 g)', 10],
];

/** The sample day, meal by meal: [slug, line text, grams]. */
const DAY: { meal: string; time: string; tip: string; items: [string, string, number][] }[] = [
  {
    meal: 'Breakfast',
    time: '8 am',
    tip: 'Besan is rich in protein for a flour. Greek yogurt doubles the protein of regular curd.',
    items: [
      ['besan-chilla', '2 besan chilla', 120],
      ['greek-yogurt-plain-low-fat', 'Greek yogurt, 1 cup', 100],
    ],
  },
  {
    meal: 'Lunch',
    time: '1 pm',
    tip: 'Paneer + dal in one meal: the biggest protein meal of the day.',
    items: [
      ['roti-chapati-plain', '2 roti', 80],
      ['dal-plain-cooked', 'Dal, 1 katori', 150],
      ['paneer', 'Paneer sabzi (100 g paneer)', 100],
      ['green-salad', 'Salad', 100],
    ],
  },
  {
    meal: 'Snack',
    time: '5 pm',
    tip: 'Milk and roasted chana: cheap, easy to carry, about 15 g together.',
    items: [
      ['roasted-chana', 'Roasted chana, 1 handful', 30],
      ['milk-toned', 'Toned milk, 1 glass', 250],
    ],
  },
  {
    meal: 'Dinner',
    time: '8:30 pm',
    tip: 'Soya chunks go into pulao, matar or a dry sabzi. 25 g dry adds about 13 g.',
    items: [
      ['rice-white-cooked', 'Rice, 1 katori', 150],
      ['rajma-curry', 'Rajma, 1 katori', 150],
      ['soya-chunks-dry', 'Soya chunks (25 g dry)', 25],
      ['curd-dahi', 'Curd, 1 katori', 150],
    ],
  },
];

/** ~25 g "anchors" for one meal. */
const ANCHORS: { title: string; parts: [string, number][] }[] = [
  { title: '100 g paneer + 1 katori dal', parts: [['paneer', 100], ['dal-plain-cooked', 150]] },
  { title: '100 g low-fat paneer + 1 roti', parts: [['paneer-low-fat', 100], ['roti-chapati-plain', 40]] },
  { title: '200 g Greek yogurt + 1 tbsp pumpkin seeds', parts: [['greek-yogurt-plain-low-fat', 200], ['pumpkin-seeds', 10]] },
  { title: '25 g soya chunks + 1 katori curd + 2 roti', parts: [['soya-chunks-dry', 25], ['curd-dahi', 150], ['roti-chapati-plain', 80]] },
  { title: '100 g tofu + 2 roti', parts: [['tofu-firm', 100], ['roti-chapati-plain', 80]] },
  { title: '1 glass milk + 1 handful roasted chana', parts: [['milk-toned', 250], ['roasted-chana', 30]] },
];

const ink = 'text-[#14231a]';
const muted = 'text-[#4b5a50]';
const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#15803d] uppercase';

function F({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link href={`/calories/${slug}`} className="font-medium underline decoration-[#15803d]/35 underline-offset-4 hover:decoration-[#15803d]">
      {children}
    </Link>
  );
}

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#15803d] underline decoration-[#15803d]/40 underline-offset-4 hover:decoration-[#15803d]">
      {children}
    </Link>
  );
}

export default function HighProteinVegetarianIndianDietPage() {
  const sources = SOURCES.flatMap(([slug, serving, grams]) => {
    const a = amt(slug, grams);
    return a ? [{ ...a, serving, per100kcal: a.kcal ? r1((a.protein / a.kcal) * 100) : 0 }] : [];
  }).sort((a, b) => b.protein - a.protein);
  const maxProtein = Math.max(1, ...sources.map((s) => s.protein));

  const day = DAY.map((m) => {
    const items = m.items.flatMap(([slug, label, grams]) => {
      const a = amt(slug, grams);
      return a ? [{ ...a, label }] : [];
    });
    return { ...m, items, kcal: items.reduce((s, i) => s + i.kcal, 0), protein: r1(items.reduce((s, i) => s + i.protein, 0)) };
  });
  const dayKcal = day.reduce((s, m) => s + m.kcal, 0);
  const dayProtein = r1(day.reduce((s, m) => s + m.protein, 0));
  const whey = amt('whey-protein-1-scoop', 30);

  const anchors = ANCHORS.map((a) => {
    const items = a.parts.flatMap(([s, g]) => amt(s, g) ?? []);
    return { ...a, slugs: items.map((i) => i.slug), kcal: items.reduce((s, i) => s + i.kcal, 0), protein: r1(items.reduce((s, i) => s + i.protein, 0)) };
  });

  return (
    <LandingShell
      path={PATH}
      className="bg-[#f5f9f3] text-[#14231a]"
      jsonLd={[
        appLd('Free calorie and protein counter with Indian vegetarian food: paneer, dal, soya, curd in katori and roti servings.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'High protein vegetarian Indian diet'),
      ]}
    >
      {/* Hero: grocery receipt */}
      <section className="relative overflow-hidden border-b border-[#dfe9da]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 78% 40%, rgba(34,197,94,0.16), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#16a34a]"
          loginClass="text-[#3f4d44] hover:text-[#14231a]"
          ctaClass="bg-[#15803d] text-white hover:bg-[#166534]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#15803d]/25 bg-[#dcfce7] px-3 py-1 text-xs font-medium text-[#166534]">
              Pure veg · no eggs needed · powder optional
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              High protein <span className="text-[#15803d]">vegetarian</span> Indian diet
            </h1>
            <p className={`max-w-xl text-lg leading-relaxed ${muted}`}>
              Paneer, dal, soya chunks, curd and chana can take a vegetarian to 100 g of protein a day. Here is how much protein each
              one gives, and a full day of normal Indian food that adds up.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={SIGNUP_HREF} className="rounded-xl bg-[#15803d] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#15803d]/25 hover:bg-[#166534]">
                Track my protein free
              </Link>
              <a href="#list" className="rounded-xl border border-[#cfdcc9] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#f5f9f3]">
                See the protein list
              </a>
            </div>
          </div>

          <figure
            className="mx-auto w-full max-w-[360px] -rotate-1"
            aria-label={`A grocery-style bill for one vegetarian day: total ${fmt(dayProtein)} g protein and ${fmt(dayKcal)} kcal`}
          >
            <div className="rounded-t-2xl border border-b-0 border-[#e3e8df] bg-[#fffef8] px-5 pt-5 pb-4 font-mono text-[13px] shadow-xl shadow-[#14532d]/10">
              <p className="text-center text-xs font-bold tracking-[0.2em] uppercase">Protein bill</p>
              <p className="text-center text-[11px] text-[#6b7a70]">1 vegetarian day · grams of protein</p>
              <div aria-hidden className="my-3 border-t border-dashed border-[#c9d3c4]" />
              <ul className="flex flex-col gap-1.5" aria-hidden>
                {day.flatMap((m) =>
                  m.items
                    .filter((i) => i.protein >= 2)
                    .map((i) => (
                      <li key={m.meal + i.slug} className="flex items-baseline gap-2">
                        <span className="min-w-0 flex-1 truncate">{i.label}</span>
                        <span className="shrink-0 tabular-nums">{i.protein.toFixed(1)}</span>
                      </li>
                    )),
                )}
              </ul>
              <div aria-hidden className="my-3 border-t border-dashed border-[#c9d3c4]" />
              <p className="flex items-baseline justify-between text-base font-bold" aria-hidden>
                <span>TOTAL</span>
                <span className="text-[#15803d] tabular-nums">{fmt(dayProtein)} g</span>
              </p>
              <p className="flex justify-between text-[11px] text-[#6b7a70]" aria-hidden>
                <span>Calories</span>
                <span className="tabular-nums">{fmt(dayKcal)} kcal</span>
              </p>
              {whey && (
                <p className="mt-2 text-[11px] text-[#6b7a70]" aria-hidden>
                  + 1 scoop whey = ~{fmt(dayProtein + whey.protein)} g
                </p>
              )}
            </div>
            <div
              aria-hidden
              className="h-3 bg-[#fffef8]"
              style={{ clipPath: 'polygon(0 0,100% 0,100% 40%,95% 100%,90% 40%,85% 100%,80% 40%,75% 100%,70% 40%,65% 100%,60% 40%,55% 100%,50% 40%,45% 100%,40% 40%,35% 100%,30% 40%,25% 100%,20% 40%,15% 100%,10% 40%,5% 100%,0 40%)' }}
            />
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className={kick}>Short answer: how do vegetarians get enough protein in India?</h2>
        <p className="text-xl leading-relaxed sm:text-2xl">
          Put one protein food in every meal (paneer, tofu, soya chunks, dal, chana, rajma, curd or Greek yogurt) and add milk or
          roasted chana as snacks. About 25 g per meal over four meals gives you 100 g a day. Whey is vegetarian and optional.
        </p>
      </section>

      {/* Protein list */}
      <section id="list" className="scroll-mt-8 border-y border-[#dfe9da] bg-white">
        <div className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>The list</p>
          <h2 className={h2}>Vegetarian protein sources, per Indian serving</h2>
          <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${muted}`}>
            Sorted by protein per serving. The small number shows <b className={ink}>grams of protein per 100 kcal</b>: higher means
            more protein for fewer calories, handy if you are also losing fat.
          </p>
          <ul className="mt-10 divide-y divide-[#e7eee3] overflow-hidden rounded-2xl border border-[#dfe9da] bg-white">
            {sources.map((s) => (
              <li key={s.slug} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3.5">
                <span className="min-w-0">
                  <F slug={s.slug}>{s.name}</F>
                  <span className={`block text-xs ${muted}`}>
                    {s.serving} · {s.approx ? '~' : ''}
                    {fmt(s.kcal)} kcal · {s.per100kcal} g / 100 kcal
                  </span>
                </span>
                <span className="text-right text-lg font-semibold text-[#15803d] tabular-nums">{s.protein} g</span>
                <span aria-hidden className="col-span-2 h-1.5 overflow-hidden rounded-full bg-[#eef4eb]">
                  <span className="block h-full rounded-full bg-[#22c55e]" style={{ width: `${(s.protein / maxProtein) * 100}%` }} />
                </span>
              </li>
            ))}
            <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 px-4 py-3.5">
              <span className="min-w-0">
                <span className="font-medium">Sattu (roasted chana flour)</span>
                <span className={`block text-xs ${muted}`}>2 tbsp (30 g) · about 120 kcal · approximate, not in RepUp’s list</span>
              </span>
              <span className="text-right text-lg font-semibold text-[#15803d] tabular-nums">~6 g</span>
            </li>
          </ul>
          <p className={`mt-4 text-sm ${muted}`}>
            Values from RepUp’s food list (IFCT and USDA); ~ = home-cooked estimate. Every food links to its full page in the{' '}
            <L href="/calories">Indian food calorie chart</L>.
          </p>
        </div>
      </section>

      {/* How to reach 100-120 g */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>The method</p>
        <h2 className={h2}>How to reach 100–120 g of protein a day as a vegetarian</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            [
              'Know your number',
              <>
                Lifting weights? About 1.6 g per kg of body weight works for most people: around 110 g at 70 kg. Get yours from the{' '}
                <L href="/protein-calculator">protein calculator</L>.
              </>,
            ],
            ['Split it over 4 meals', 'Breakfast, lunch, a snack and dinner with about 25–30 g each. Much easier than 60 g at dinner.'],
            ['Give each meal an anchor', 'One main protein food per meal (see below), then dal, curd, milk or chana to fill the gap.'],
          ].map(([t, d], i) => (
            <li key={String(t)} className="rounded-2xl border border-[#dfe9da] bg-white p-6">
              <span className="text-sm font-bold text-[#15803d] tabular-nums">0{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{t}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{d}</p>
            </li>
          ))}
        </ol>

        <h3 className="mt-14 text-2xl font-semibold tracking-tight">Meal anchors: about 15–27 g each</h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {anchors.map((a) => (
            <li key={a.title} className="flex items-center gap-4 rounded-2xl border border-[#dfe9da] bg-white p-4">
              <span className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[#dcfce7] text-[#166534]">
                <span className="text-xl leading-none font-bold tabular-nums">{Math.round(a.protein)}</span>
                <span className="text-[10px] font-semibold">g protein</span>
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug">{a.title}</span>
                <span className={`block text-xs ${muted}`}>about {fmt(a.kcal)} kcal</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Sample day */}
      <section id="sample-day" className="scroll-mt-8 border-y border-[#dfe9da] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Sample day</p>
          <h2 className={h2}>
            A vegetarian day with about {fmt(dayProtein)} g of protein
          </h2>
          <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${muted}`}>
            Normal home food, about {fmt(dayKcal)} kcal. Eat more or less rice and roti to match your calorie target. Add one scoop of
            whey if you want to reach 120 g or more.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {day.map((m) => (
              <article key={m.meal} className="flex flex-col overflow-hidden rounded-2xl border border-[#dfe9da] bg-[#f5f9f3]">
                <div className="flex items-baseline justify-between gap-2 border-b border-[#dfe9da] bg-white px-5 py-4">
                  <h3 className="text-lg font-semibold">{m.meal}</h3>
                  <span className={`text-xs ${muted}`}>{m.time}</span>
                </div>
                <ul className="flex flex-col gap-2 px-5 py-4 text-[15px]">
                  {m.items.map((i) => (
                    <li key={i.slug} className="flex items-baseline justify-between gap-3">
                      <F slug={i.slug}>{i.label}</F>
                      <span className={`shrink-0 tabular-nums ${muted}`}>{i.protein} g</span>
                    </li>
                  ))}
                </ul>
                <p className={`mt-auto px-5 pb-4 text-sm leading-relaxed ${muted}`}>{m.tip}</p>
                <p className="flex justify-between border-t border-[#dfe9da] bg-white px-5 py-3 text-sm font-semibold tabular-nums">
                  <span className="text-[#15803d]">{m.protein} g protein</span>
                  <span>~{fmt(m.kcal)} kcal</span>
                </p>
              </article>
            ))}
          </div>
          <p className={`mt-6 max-w-2xl text-[15px] leading-relaxed ${muted}`}>
            Want more breakfast ideas? See{' '}
            <L href="/protein-rich-indian-breakfast">protein-rich Indian breakfasts</L>. Trying to bulk up? The{' '}
            <L href="/weight-gain-diet-indian">Indian weight gain diet</L> adds calories on top of this.
          </p>
        </div>
      </section>

      {/* Tips */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Good to know</p>
        <h2 className={h2}>Tips for a vegetarian high-protein diet</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Watch the calories that come along', 'Paneer, peanuts and nuts carry a lot of fat. Great for gaining; for fat loss pick low-fat paneer, Greek yogurt, soya and dal more often.'],
            ['Mix dal and grain', 'Dal with roti or rice gives a better mix of amino acids than either alone. The classic thali already does this.'],
            ['Soya chunks are cheap protein', 'Soak, squeeze and add to pulao, matar or a dry sabzi. A handful adds about 13 g.'],
            ['Greek yogurt or hung curd', 'Straining curd makes it thicker and higher in protein per spoon. Plain, not the sweet flavoured cups.'],
            ['Vegan?', 'Tofu, soya chunks, dal, chana, rajma, peanuts and seeds still get you there. Skip the milk, curd and whey lines.'],
            ['Lifting weights?', <>Protein works best with training. Log your sets and see your progress with the <L href="/muscle-gain-workout-log">muscle gain workout log</L>.</>],
          ].map(([t, d]) => (
            <li key={String(t)} className="rounded-2xl border border-[#dfe9da] bg-white p-6">
              <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#22c55e]" />
              <h3 className="text-lg font-semibold">{t}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{d}</p>
            </li>
          ))}
        </ul>
        <aside className="mt-8 max-w-3xl rounded-2xl border border-[#dfe9da] bg-[#eef4eb] p-5 text-[15px] leading-relaxed text-[#2f3d34]">
          <b className={ink}>Health note:</b> for healthy adults, up to about 2.2 g per kg a day is generally considered safe. If you
          have kidney disease, diabetes, are pregnant or have another medical condition, ask your doctor or a dietitian before
          raising your protein.
        </aside>
      </section>

      {/* In RepUp */}
      <section className="border-y border-[#dfe9da] bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="food" theme="light" />
          </div>
          <div>
            <p className={kick}>Track it in RepUp (Food mode)</p>
            <h2 className={h2}>See your protein add up, meal by meal</h2>
            <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
              RepUp is free with no ads. In Food mode you set a calorie and protein target and log each meal. The day shows protein
              eaten and left, so you know if dinner needs paneer or just dal.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                ['Indian veg foods', 'Paneer, dal, rajma, chole, soya, curd and more, in katori, roti or piece sizes.'],
                ['Hindi / Hinglish names', 'Search dahi, chana, matar or doodh.'],
                ['Your own split', 'Set calories, then protein / carbs / fat in %; grams are worked out for you.'],
                ['Barcode scan', 'Greek yogurt cups, whey, oats or tofu packs by barcode.'],
              ].map(([t, d]) => (
                <li key={t}>
                  <h3 className="font-semibold">{t}</h3>
                  <p className={`mt-1 text-[15px] leading-relaxed ${muted}`}>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="bg-[#fafaf9]">
        <FaqSection faqs={FAQS} title="Vegetarian protein: questions" />
        <CtaBand title="Hit your protein, the vegetarian way." body="Free calorie and protein counter with Indian food. No ads." cta="Start tracking free" />
      </div>
    </LandingShell>
  );
}
