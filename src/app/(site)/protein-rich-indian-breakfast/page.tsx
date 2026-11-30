import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { amountFor, foodPage } from '@/lib/food/pages';

/**
 * /protein-rich-indian-breakfast. Archetype "morning newspaper": a newsprint
 * front page with a serif masthead ("The Protein Breakfast, morning edition"),
 * the lead story as the H1 and a "top 3 by protein" sidebar; the breakfasts
 * are laid out as column items by how long they take (weekday quick vs weekend).
 * Accent: teal ink #0f766e on newsprint #f7f4ec, black rules.
 * Numbers come from RepUp's food list (same as /calories/<slug>).
 * Main keywords: protein rich Indian breakfast, high protein Indian breakfast,
 * high protein breakfast vegetarian Indian, protein breakfast ideas, egg
 * breakfast high protein.
 */

const PATH = '/protein-rich-indian-breakfast';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Protein Rich Indian Breakfast: 15 Ideas (Veg & Egg) | RepUp',
  description:
    '15 protein-rich Indian breakfasts with grams of protein and kcal: besan chilla, paneer bhurji, egg bhurji, oats, poha with peanuts, Greek yogurt and more.',
  keywords: [
    'protein rich Indian breakfast',
    'high protein Indian breakfast',
    'high protein breakfast vegetarian Indian',
    'protein breakfast ideas Indian',
    'high protein breakfast for weight loss Indian',
    'egg breakfast high protein',
    'healthy Indian breakfast',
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
    q: 'How much protein should breakfast have?',
    a: 'About 20–30 g is a good target for most adults who want more protein, especially if you lift weights or are losing fat. It makes your daily total much easier to reach than leaving most of it for dinner.',
  },
  {
    q: 'What is the highest protein Indian breakfast?',
    a: 'From home food: paneer bhurji with roti, egg bhurji or an omelette with toast, besan or moong dal chilla with curd, and a Greek yogurt bowl. A milk shake with a scoop of whey gives the most, about 30 g, if you use powder.',
  },
  {
    q: 'What is a good high-protein vegetarian Indian breakfast?',
    a: 'Besan chilla or moong dal chilla with curd, paneer bhurji or paneer paratha with curd, a Greek yogurt bowl with seeds, oats cooked in milk, or sprouts chaat with a glass of milk.',
  },
  {
    q: 'Are poha, upma and idli high in protein?',
    a: 'Not by themselves: a plate of poha or 3 idli with sambar has about 6–10 g. Add peanuts, a katori of curd, sprouts or 2 boiled eggs on the side to push them closer to 15–20 g.',
  },
  {
    q: 'Is a high-protein breakfast good for weight loss?',
    a: 'It can help. Protein tends to keep you full for longer, which may make it easier to eat less later in the day. Weight loss still depends on your total calories for the day.',
  },
];

type Line = [slug: string, label: string, grams: number];
type Breakfast = { name: string; diet: 'Veg' | 'Egg'; time: string; note?: string; items: Line[] };

const GROUPS: { title: string; dek: string; items: Breakfast[] }[] = [
  {
    title: 'Weekday: 10 minutes or less',
    dek: 'No cooking or almost none. For mornings when you’re running late.',
    items: [
      {
        name: 'Greek yogurt bowl',
        diet: 'Veg',
        time: '2 min',
        items: [['greek-yogurt-plain-low-fat', 'Greek yogurt, 200 g', 200], ['banana', '1 banana', 100], ['pumpkin-seeds', 'Pumpkin seeds, 1 tbsp', 10]],
      },
      {
        name: 'Milk, whey and banana shake',
        diet: 'Veg',
        time: '2 min',
        note: 'Whey is optional; it’s just the quickest 20+ g.',
        items: [['milk-toned', 'Toned milk, 1 glass', 250], ['whey-protein-1-scoop', 'Whey, 1 scoop', 30], ['banana', '1 banana', 100]],
      },
      {
        name: 'Oats cooked in milk',
        diet: 'Veg',
        time: '5 min',
        items: [['oats-dry', 'Oats, ½ cup dry', 40], ['milk-toned', 'Toned milk, 1 glass', 250], ['chia-seeds', 'Chia seeds, 1 tbsp', 12]],
      },
      {
        name: 'Boiled eggs on toast',
        diet: 'Egg',
        time: '10 min',
        items: [['egg-boiled', '2 boiled eggs', 100], ['bread-brown-whole-wheat', '2 slices brown bread', 56]],
      },
      {
        name: 'Masala omelette and toast',
        diet: 'Egg',
        time: '10 min',
        items: [['omelette', '2-egg omelette', 120], ['bread-brown-whole-wheat', '2 slices brown bread', 56]],
      },
      {
        name: 'Egg bhurji and toast',
        diet: 'Egg',
        time: '10 min',
        items: [['egg-bhurji', 'Egg bhurji, 1 katori', 100], ['bread-brown-whole-wheat', '2 slices brown bread', 56]],
      },
      {
        name: 'Sprouts chaat and milk',
        diet: 'Veg',
        time: '5 min',
        note: 'Sprout the moong over 2 nights, then it’s instant all week.',
        items: [['sprouts-moong', 'Sprouts chaat, 1½ katori', 150], ['milk-toned', 'Toned milk, 1 glass', 250]],
      },
    ],
  },
  {
    title: 'Weekday: 15–20 minutes',
    dek: 'A little stove time, still before office.',
    items: [
      {
        name: 'Besan chilla and curd',
        diet: 'Veg',
        time: '15 min',
        items: [['besan-chilla', '2 besan chilla', 120], ['curd-dahi', 'Curd, 1 katori', 150]],
      },
      {
        name: 'Paneer bhurji and roti',
        diet: 'Veg',
        time: '15 min',
        items: [['paneer-bhurji', 'Paneer bhurji, 1 katori', 100], ['roti-chapati-plain', '2 roti', 80]],
      },
      {
        name: 'Poha with peanuts and curd',
        diet: 'Veg',
        time: '15 min',
        items: [['poha', 'Poha, 1 plate', 180], ['peanuts', 'Extra peanuts, 1 tbsp', 15], ['curd-dahi', 'Curd, 1 katori', 150]],
      },
      {
        name: 'Upma and curd',
        diet: 'Veg',
        time: '20 min',
        note: 'Add peas or a handful of roasted chana for a few grams more.',
        items: [['upma', 'Upma, 1 plate', 200], ['curd-dahi', 'Curd, 1 katori', 150]],
      },
    ],
  },
  {
    title: 'Weekend or plan ahead',
    dek: 'Soaked dal, batter or dough: worth it when you have time.',
    items: [
      {
        name: 'Moong dal chilla and curd',
        diet: 'Veg',
        time: 'Soak overnight',
        items: [['moong-dal-chilla', '2 moong dal chilla', 120], ['curd-dahi', 'Curd, 1 katori', 150]],
      },
      {
        name: 'Paneer paratha and curd',
        diet: 'Veg',
        time: '30 min',
        items: [['paneer-paratha', '1 paneer paratha', 130], ['curd-dahi', 'Curd, 1 katori', 150]],
      },
      {
        name: 'Missi roti and curd',
        diet: 'Veg',
        time: '25 min',
        items: [['missi-roti', '2 missi roti', 120], ['curd-dahi', 'Curd, 1 katori', 150]],
      },
      {
        name: 'Idli, sambar and eggs',
        diet: 'Egg',
        time: 'Batter ready',
        note: 'Idli-sambar alone is about 10 g; the eggs (or a katori of curd) lift it.',
        items: [['idli', '3 idli', 120], ['sambar', 'Sambar, 1 katori', 150], ['egg-boiled', '2 boiled eggs', 100]],
      },
    ],
  },
];

/** Protein boosters for any breakfast: [slug, label, grams]. */
const BOOSTERS: Line[] = [
  ['whey-protein-1-scoop', '1 scoop whey in milk', 30],
  ['egg-boiled', '2 boiled eggs on the side', 100],
  ['greek-yogurt-plain-low-fat', '1 cup Greek yogurt on the side', 100],
  ['paneer', '50 g paneer, crumbled into poha or upma', 50],
  ['milk-toned', '1 glass toned milk', 250],
  ['egg-white-boiled', '2 egg whites', 66],
  ['roasted-chana', '1 handful roasted chana', 30],
  ['curd-dahi', '1 katori curd', 150],
];

const ink = 'text-[#111111]';
const muted = 'text-[#4a4a44]';
const serif = 'font-serif';
const h2 = `${serif} text-3xl font-bold tracking-tight text-balance sm:text-4xl`;
const kick = 'mb-3 text-xs font-bold tracking-[0.18em] text-[#0f766e] uppercase';

function F({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link href={`/calories/${slug}`} className="underline decoration-[#0f766e]/30 underline-offset-4 hover:decoration-[#0f766e]">
      {children}
    </Link>
  );
}

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#0f766e] underline decoration-[#0f766e]/40 underline-offset-4 hover:decoration-[#0f766e]">
      {children}
    </Link>
  );
}

export default function ProteinRichIndianBreakfastPage() {
  const groups = GROUPS.map((g) => ({
    ...g,
    items: g.items
      .map((b) => {
        const lines = b.items.flatMap(([slug, label, grams]) => {
          const a = amt(slug, grams);
          return a ? [{ ...a, label }] : [];
        });
        return { ...b, lines, kcal: lines.reduce((s, l) => s + l.kcal, 0), protein: r1(lines.reduce((s, l) => s + l.protein, 0)) };
      })
      .filter((b) => b.lines.length > 0)
      .sort((a, b) => b.protein - a.protein),
  }));
  const all = groups.flatMap((g) => g.items);
  /** Top 3 from home food (no powder) for the front-page sidebar. */
  const top = [...all].filter((b) => !b.items.some(([s]) => s === 'whey-protein-1-scoop')).sort((a, b) => b.protein - a.protein).slice(0, 3);
  const boosters = BOOSTERS.flatMap(([slug, label, grams]) => {
    const a = amt(slug, grams);
    return a ? [{ ...a, label }] : [];
  }).sort((a, b) => b.protein - a.protein);

  return (
    <LandingShell
      path={PATH}
      className="bg-[#f7f4ec] text-[#111111]"
      jsonLd={[
        appLd('Free calorie and protein counter with Indian food: log chilla, paneer, eggs, oats and poha by serving and see protein for the day.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Protein-rich Indian breakfast'),
      ]}
    >
      {/* Front page */}
      <section className="border-b-4 border-double border-[#111111]">
        <SiteNav
          upClass="text-[#0f766e]"
          loginClass="text-[#333333] hover:text-[#111111]"
          ctaClass="bg-[#111111] text-white hover:bg-[#2a2a2a]"
        />
        <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6">
          <div className="border-y-2 border-[#111111] py-3 text-center">
            <p className={`${serif} text-[1.7rem] leading-none font-black tracking-tight sm:text-5xl md:text-6xl`} aria-hidden>
              The Protein Breakfast
            </p>
          </div>
          <p className={`flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-[#111111] py-2 text-[11px] font-semibold tracking-wide uppercase ${muted}`}>
            <span>Morning edition</span>
            <span>{all.length} breakfasts · veg & egg</span>
            <span>Protein first</span>
          </p>
        </div>
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1.6fr_1fr] md:py-14 [&>*]:min-w-0">
          <div className="flex flex-col gap-6 md:border-r md:border-[#cfc9b8] md:pr-10">
            <p className={kick}>Lead story</p>
            <h1 className={`${serif} text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl md:text-[3.4rem]`}>
              Protein-rich Indian breakfast: {all.length} ideas with the grams
            </h1>
            <p className={`max-w-xl text-lg leading-relaxed ${muted}`}>
              Most Indian breakfasts are light on protein. These {all.length} are not: chilla, paneer, eggs, curd, oats in milk and more,
              each with grams of protein and calories, sorted by how much time you have.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={SIGNUP_HREF} className="rounded-lg bg-[#0f766e] px-6 py-3.5 text-base font-semibold text-white hover:bg-[#115e59]">
                Track my protein free
              </Link>
              <a href="#ideas" className="rounded-lg border border-[#111111] px-6 py-3.5 text-base font-semibold hover:bg-[#111111]/5">
                Read all {all.length}
              </a>
            </div>
          </div>
          <aside aria-label="Top 3 breakfasts by protein (home food, no powder)">
            <p className={kick}>Top 3 by protein</p>
            <ol className="flex flex-col divide-y divide-[#cfc9b8] border-y border-[#111111]">
              {top.map((b, i) => (
                <li key={b.name} className="flex items-center gap-4 py-4">
                  <span className={`${serif} w-8 shrink-0 text-4xl leading-none font-black text-[#0f766e]`}>{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className={`${serif} block text-lg leading-snug font-bold`}>{b.name}</span>
                    <span className={`block text-xs ${muted}`}>
                      {b.diet} · {b.time} · ~{fmt(b.kcal)} kcal
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-2xl font-bold tabular-nums">{Math.round(b.protein)} g</span>
                    <span className={`block text-[10px] uppercase ${muted}`}>protein</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className={`mt-3 text-xs ${muted}`}>From home food only, no protein powder.</p>
          </aside>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className={kick}>Short answer: what is a protein-rich Indian breakfast?</h2>
        <p className={`${serif} text-xl leading-relaxed sm:text-2xl`}>
          Aim for about 20–30 g of protein. Easy Indian options: paneer bhurji with roti, egg bhurji or an omelette with toast, besan
          or moong dal chilla with curd, a Greek yogurt bowl, or oats cooked in milk. Poha, upma and idli are low in protein alone, so
          add curd, peanuts, sprouts or eggs on the side.
        </p>
      </section>

      {/* Ideas */}
      <section id="ideas" className="scroll-mt-8 border-t-2 border-[#111111]">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-16">
          {groups.map((g, gi) => (
            <div key={g.title} className={gi ? 'mt-16' : ''}>
              <div className="border-b-2 border-[#111111] pb-3">
                <p className={kick}>Section {String.fromCharCode(65 + gi)}</p>
                <h2 className={h2}>{g.title}</h2>
                <p className={`mt-2 text-[17px] ${muted}`}>{g.dek}</p>
              </div>
              <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
                {g.items.map((b) => (
                  <article key={b.name} className="flex flex-col gap-3 border-b border-[#cfc9b8] py-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className={`${serif} text-xl leading-snug font-bold`}>{b.name}</h3>
                      <span className="shrink-0 rounded bg-[#0f766e] px-2 py-1 text-sm font-bold text-white tabular-nums">{Math.round(b.protein)} g</span>
                    </div>
                    <p className={`text-xs font-semibold tracking-wide uppercase ${muted}`}>
                      <span className={b.diet === 'Egg' ? 'text-[#b45309]' : 'text-[#15803d]'}>{b.diet}</span> · {b.time} · ~{fmt(b.kcal)} kcal
                    </p>
                    <ul className="flex flex-col gap-1 text-[15px]">
                      {b.lines.map((l) => (
                        <li key={l.slug} className="flex items-baseline justify-between gap-3">
                          <F slug={l.slug}>{l.label}</F>
                          <span className={`shrink-0 text-sm tabular-nums ${muted}`}>{l.protein} g</span>
                        </li>
                      ))}
                    </ul>
                    {b.note && <p className={`text-sm leading-relaxed italic ${muted}`}>{b.note}</p>}
                  </article>
                ))}
              </div>
            </div>
          ))}
          <p className={`mt-8 text-sm ${muted}`}>
            Protein and kcal from RepUp’s food list; home-cooked dishes are typical recipes with normal oil. Every food links to its
            page in the <L href="/calories">Indian food calorie chart</L>.
          </p>
        </div>
      </section>

      {/* Boosters */}
      <section className="border-y-2 border-[#111111] bg-[#efeadd]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.3fr] md:py-16 [&>*]:min-w-0">
          <div>
            <p className={kick}>Opinion</p>
            <h2 className={h2}>Keep your favourite breakfast. Just add protein.</h2>
            <p className={`mt-4 text-[17px] leading-relaxed ${muted}`}>
              Love your aloo paratha or poha? Keep it, and put one of these on the side. Each adds about 5–25 g of protein with little effort.
            </p>
            <p className={`mt-4 text-[17px] leading-relaxed ${muted}`}>
              To find your daily protein target, use the <L href="/protein-calculator">protein calculator</L>. Vegetarian? The{' '}
              <L href="/high-protein-vegetarian-indian-diet">high protein vegetarian Indian diet</L> plans a full day.
            </p>
          </div>
          <ul className="divide-y divide-[#cfc9b8] border-y border-[#111111]">
            {boosters.map((b) => (
              <li key={b.slug} className="flex items-center justify-between gap-4 py-3.5 text-[15px]">
                <span className="min-w-0">
                  <F slug={b.slug}>{b.label}</F>
                  <span className={`block text-xs ${muted}`}>
                    {b.approx ? '~' : ''}
                    {fmt(b.kcal)} kcal
                  </span>
                </span>
                <span className="shrink-0 text-lg font-bold text-[#0f766e] tabular-nums">+{b.protein} g</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tips */}
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 md:py-16">
        <p className={kick}>Notes from the desk</p>
        <h2 className={h2}>Make it a habit</h2>
        <div className="mt-8 grid gap-x-10 gap-y-6 text-[16px] leading-relaxed sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Prep on Sunday', 'Boil 6 eggs, sprout moong, make chilla batter or hung curd. Weekday breakfast then takes 5 minutes.'],
            ['Pick 3 and rotate', 'You don’t need 15 different breakfasts. Three you like, on repeat, is enough.'],
            ['Watch the extras', 'Butter, ghee, sugar in chai and sweet cereals add calories without protein. Count them too.'],
            ['Building muscle?', <>A protein breakfast helps hit your daily number. Pair it with training in the <L href="/muscle-gain-workout-log">muscle gain workout log</L>.</>],
            ['Trying to gain weight?', <>Take the bigger options (paratha, shake, poha with peanuts) and see the <L href="/weight-gain-diet-indian">Indian weight gain diet</L>.</>],
            ['Health conditions', 'Kidney disease, diabetes or pregnancy? Ask your doctor or dietitian how much protein is right for you.'],
          ].map(([t, d]) => (
            <div key={String(t)} className="border-t border-[#111111] pt-3">
              <h3 className={`${serif} text-lg font-bold`}>{t}</h3>
              <p className={`mt-1 ${muted}`}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* In RepUp */}
      <section className="border-t-2 border-[#111111] bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-16 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="food" theme="light" />
          </div>
          <div>
            <p className={kick}>Track it in RepUp (Food mode)</p>
            <h2 className={h2}>See how much protein breakfast really gave you</h2>
            <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
              Log breakfast in RepUp’s Food mode and see protein eaten and left for the day. Free, no ads, on Android, iPhone and
              laptop.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                ['Same as yesterday', 'Same breakfast every day? Copy it in one tap.'],
                ['Indian servings', 'Chilla, katori, roti, slice or glass. Search anda, dahi or doodh too.'],
                ['Barcode scan', 'Oats, bread, Greek yogurt or whey packs in a second.'],
                ['Protein target', 'Set calories and your protein / carbs / fat split; grams are worked out.'],
              ].map(([t, d]) => (
                <li key={t}>
                  <h3 className={`font-semibold ${ink}`}>{t}</h3>
                  <p className={`mt-1 text-[15px] leading-relaxed ${muted}`}>{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="border-t border-[#cfc9b8] bg-[#fafaf9]">
        <FaqSection faqs={FAQS} title="Protein breakfast: questions" />
        <CtaBand title="Start the day with protein. Count it in seconds." body="Free calorie and protein counter with Indian food. No ads." cta="Start tracking free" />
      </div>
    </LandingShell>
  );
}
