import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, howToLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { nutrientsFor, type OilLevel } from '@/lib/food/core';
import { amountFor, foodPage } from '@/lib/food/pages';

/**
 * /how-to-count-calories-indian-food. Archetype "serving ruler": a warm cream
 * page measured out like a kitchen ruler: roti, katori and teaspoon drawn with
 * their grams and kcal, then the oil dial (less / normal / extra).
 * Accent: turmeric #d97706 / #b45309 on cream #fffbf2.
 * Numbers come from RepUp's food list (same as /calories/<slug>).
 * Main keywords: how to count calories in Indian food, calories in home cooked
 * Indian food, katori size in grams, roti calories, Indian food calorie counting.
 */

const PATH = '/how-to-count-calories-indian-food';

export const metadata = landingMetadata({
  path: PATH,
  title: 'How to Count Calories in Indian Food (Simple Guide) | RepUp',
  description:
    'Count calories in home-cooked Indian food: roti and katori sizes in grams, the oil and ghee trick, eating out and quick estimates, with real numbers.',
  keywords: [
    'how to count calories in Indian food',
    'calories in home cooked Indian food',
    'katori size in grams',
    'how many calories in 1 roti',
    'Indian food calorie counting',
    'calorie counting for Indian diet',
    'how to track calories in Indian food',
  ],
});

/** kcal and protein for `grams` of a RepUp food; undefined if the slug is missing. */
function amt(slug: string, grams: number) {
  const p = foodPage(slug);
  if (!p) return undefined;
  const v = amountFor(p, grams);
  return { slug, name: p.name, kcal: v.kcal, protein: v.protein, approx: p.food.approx };
}
/** kcal for prose, with a safe approximate fallback. */
const kc = (slug: string, grams: number, fallback: number) => amt(slug, grams)?.kcal ?? fallback;
const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

const FAQS: Faq[] = [
  {
    q: 'How many grams is one katori?',
    a: 'There is no fixed size, but a regular katori of dal, sabzi or curry holds about 150 g, and a katori of cooked rice about 150 g. RepUp uses these sizes. Weigh your own katori once on a kitchen scale and you will know for good.',
  },
  {
    q: 'How many calories are in one roti?',
    a: 'A medium plain roti of about 40 g has around 105 kcal. A small one (30 g) is about 80 kcal and a big one (55 g) about 145 kcal. Ghee on top adds roughly 45 kcal per teaspoon.',
  },
  {
    q: 'How do I count the oil in home-cooked sabzi?',
    a: 'The easiest way: in RepUp, pick less, normal or extra oil for the dish. For a closer number, measure the oil you pour into the kadhai with a spoon, divide by the number of katoris the dish makes, and add about 45 kcal per teaspoon.',
  },
  {
    q: 'Do I need to weigh my food?',
    a: 'No. Servings (roti, katori, piece) are good enough for most people. Weighing a few common foods once, like your katori of rice or your roti, makes your servings more accurate without weighing every meal.',
  },
  {
    q: 'How accurate is calorie counting for Indian food?',
    a: 'Home-cooked food is always an estimate, often off by 10–20% because oil and recipes vary. That is fine: if you log the same way every day, your weekly average and your weight trend still tell you what you need to know.',
  },
  {
    q: 'How do I count calories when eating out?',
    a: 'Restaurant curries usually have more oil, butter and cream than home food. Log the closest dish and pick extra oil, count naan and rice separately, and do not worry about being exact for one meal.',
  },
];

const STEPS = [
  { name: 'Weigh your katori and roti once', text: 'Fill your usual katori with dal and weigh it, and weigh one roti. Now your servings match your kitchen.' },
  { name: 'Log in servings', text: 'Log each food as roti, katori, piece or plate. Type grams only when you have them.' },
  { name: 'Add the oil', text: 'For home-cooked dishes, choose less, normal or extra oil, or add the ghee you put on top.' },
  { name: 'Log as you eat', text: 'Log right after each meal, not at night. Copy a repeat meal from yesterday in one tap.' },
  { name: 'Look at the week', text: 'Judge your average calories over 7 days and your weight trend, not one perfect day.' },
];

/** The ruler in the hero: drawn servings with grams and kcal. */
const RULER: { slug: string; grams: number; label: string; shape: 'roti' | 'katori' | 'spoon' | 'idli' }[] = [
  { slug: 'roti-chapati-plain', grams: 40, label: '1 roti', shape: 'roti' },
  { slug: 'rice-white-cooked', grams: 150, label: '1 katori rice', shape: 'katori' },
  { slug: 'dal-tadka-dal-fry', grams: 150, label: '1 katori dal tadka', shape: 'katori' },
  { slug: 'idli', grams: 40, label: '1 idli', shape: 'idli' },
  { slug: 'cooking-oil', grams: 5, label: '1 tsp oil', shape: 'spoon' },
];

/** Everyday servings table: [slug, serving text, grams]. */
const SERVINGS: [string, string, number][] = [
  ['roti-chapati-plain', '1 medium roti', 40],
  ['rice-white-cooked', '1 katori', 150],
  ['dal-plain-cooked', '1 katori', 150],
  ['dal-tadka-dal-fry', '1 katori', 150],
  ['rajma-curry', '1 katori', 150],
  ['mixed-veg-sabzi', '1 katori', 150],
  ['aloo-sabzi-dry', '1 katori', 150],
  ['paneer-butter-masala', '1 katori', 150],
  ['curd-dahi', '1 katori', 150],
  ['poha', '1 plate', 180],
  ['idli', '1 idli', 40],
  ['paratha-plain', '1 paratha', 80],
  ['ghee', '1 tsp', 5],
];

/** Oil dial: one katori of each dish at less / normal / extra oil (RepUp's own adjustment). */
const OIL_DISHES = ['aloo-sabzi-dry', 'bhindi-masala', 'dal-tadka-dal-fry', 'paneer-butter-masala'];
const LEVELS: OilLevel[] = ['less', 'normal', 'extra'];

/** Eating out: [slug, serving, grams]. */
const OUT: [string, string, number][] = [
  ['butter-chicken', '1 katori', 150],
  ['paneer-butter-masala', '1 katori', 150],
  ['dal-makhani', '1 katori', 150],
  ['butter-naan', '1 naan', 100],
  ['chicken-biryani', '1 plate', 300],
  ['masala-dosa', '1 dosa', 200],
  ['chole-chana-masala', '1 katori', 150],
  ['bhatura', '1 bhatura', 90],
];

const ink = 'text-[#1c1917]';
const muted = 'text-[#57534e]';
const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#b45309] uppercase';

function F({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link href={`/calories/${slug}`} className="font-medium underline decoration-[#d97706]/40 underline-offset-4 hover:decoration-[#d97706]">
      {children}
    </Link>
  );
}

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#b45309] underline decoration-[#d97706]/40 underline-offset-4 hover:decoration-[#b45309]">
      {children}
    </Link>
  );
}

/** Small drawn serving: roti circle, katori bowl, idli, teaspoon. */
function Shape({ shape }: { shape: (typeof RULER)[number]['shape'] }) {
  return (
    <svg viewBox="0 0 48 48" className="size-11 shrink-0" aria-hidden>
      {shape === 'roti' && (
        <>
          <circle cx="24" cy="24" r="19" fill="#f5d9a6" stroke="#b45309" strokeWidth="1.5" />
          {[
            [17, 18],
            [29, 16],
            [24, 28],
            [32, 30],
            [15, 30],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill="#c2803a" opacity="0.6" />
          ))}
        </>
      )}
      {shape === 'katori' && (
        <>
          <ellipse cx="24" cy="18" rx="19" ry="5" fill="#fde68a" stroke="#78716c" strokeWidth="1.5" />
          <path d="M5 18 Q8 38 24 38 Q40 38 43 18" fill="#e7e5e4" stroke="#78716c" strokeWidth="1.5" />
        </>
      )}
      {shape === 'idli' && <ellipse cx="24" cy="27" rx="18" ry="10" fill="#fafaf9" stroke="#78716c" strokeWidth="1.5" />}
      {shape === 'spoon' && (
        <>
          <ellipse cx="16" cy="24" rx="10" ry="7" fill="#fde68a" stroke="#78716c" strokeWidth="1.5" />
          <rect x="25" y="22.5" width="19" height="3" rx="1.5" fill="#a8a29e" />
        </>
      )}
    </svg>
  );
}

export default function HowToCountCaloriesIndianFoodPage() {
  const ruler = RULER.flatMap((r) => {
    const a = amt(r.slug, r.grams);
    return a ? [{ ...r, ...a }] : [];
  });
  const servings = SERVINGS.flatMap(([slug, serving, grams]) => {
    const a = amt(slug, grams);
    return a ? [{ ...a, serving, grams }] : [];
  });
  const roti = foodPage('roti-chapati-plain');
  const rotiSizes = roti
    ? [...roti.food.servings].sort((a, b) => a.grams - b.grams).map((s) => ({ label: s.label, grams: s.grams, kcal: amountFor(roti, s.grams).kcal }))
    : [];
  const oil = OIL_DISHES.flatMap((slug) => {
    const p = foodPage(slug);
    if (!p) return [];
    return [{ slug, name: p.name, kcal: LEVELS.map((l) => nutrientsFor(p.food, 150, l).kcal) }];
  });
  const out = OUT.flatMap(([slug, serving, grams]) => {
    const a = amt(slug, grams);
    return a ? [{ ...a, serving }] : [];
  });
  const tspOil = kc('cooking-oil', 5, 44);
  const tbspOil = kc('cooking-oil', 14, 124);

  return (
    <LandingShell
      path={PATH}
      className="bg-[#fffbf2] text-[#1c1917]"
      jsonLd={[
        appLd('Free calorie counter for Indian food: log roti, katori and piece servings, pick less or extra oil, scan packets and track protein.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'How to count calories in Indian food'),
        howToLd('How to count calories in Indian food', STEPS),
      ]}
    >
      {/* Hero: serving ruler */}
      <section className="relative overflow-hidden border-b border-[#f1e4c8]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 80% 35%, rgba(245,158,11,0.18), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#d97706]"
          loginClass="text-[#44403c] hover:text-[#1c1917]"
          ctaClass="bg-[#1c1917] text-white hover:bg-[#292524]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#d97706]/30 bg-[#fef3c7] px-3 py-1 text-xs font-medium text-[#92400e]">
              Roti · katori · teaspoon of oil
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              How to count calories in <span className="text-[#d97706]">Indian food</span>
            </h1>
            <p className={`max-w-xl text-lg leading-relaxed ${muted}`}>
              Dal, sabzi and roti don’t come with a label. Here is a simple way to count them anyway: know your servings, count the
              oil, and log the same way every day.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={SIGNUP_HREF} className="rounded-xl bg-[#b45309] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#d97706]/25 hover:bg-[#92400e]">
                Start counting free
              </Link>
              <a href="#servings" className="rounded-xl border border-[#d6d3d1] bg-white px-6 py-3.5 text-base font-semibold hover:bg-[#fafaf9]">
                See the servings
              </a>
            </div>
          </div>

          <figure
            className="mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl border border-[#e7d8b8] bg-white shadow-xl shadow-[#b45309]/10"
            aria-label={`Serving ruler: ${ruler.map((r) => `${r.label} ${r.kcal} kcal`).join(', ')}`}
          >
            <div aria-hidden className="flex h-8 items-end gap-[7px] border-b border-[#e7d8b8] bg-[#fef3c7] px-4">
              {Array.from({ length: 40 }, (_, i) => (
                <span key={i} className={`w-px shrink-0 bg-[#92400e] ${i % 5 === 0 ? 'h-4' : 'h-2'}`} />
              ))}
            </div>
            <ul className="divide-y divide-dashed divide-[#e7d8b8]" aria-hidden>
              {ruler.map((r) => (
                <li key={r.slug} className="flex items-center gap-3 px-4 py-3">
                  <Shape shape={r.shape} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold">{r.label}</span>
                    <span className={`block text-xs ${muted}`}>{r.grams} g</span>
                  </span>
                  <span className="shrink-0 text-right text-lg font-semibold tabular-nums">
                    {r.approx ? '~' : ''}
                    {fmt(r.kcal)} <span className={`text-xs font-normal ${muted}`}>kcal</span>
                  </span>
                </li>
              ))}
            </ul>
            <figcaption className="border-t border-[#e7d8b8] bg-[#fffbf2] px-4 py-2.5 text-xs text-[#78716c]">
              ~ = home-cooked estimate. Values from RepUp’s food list.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className={kick}>Short answer: how do you count calories in Indian food?</h2>
        <p className="text-xl leading-relaxed sm:text-2xl">
          Count in servings you already use: 1 roti, 1 katori, 1 piece. Know a few numbers (a medium roti is about{' '}
          {fmt(kc('roti-chapati-plain', 40, 106))} kcal, a katori of rice about {fmt(kc('rice-white-cooked', 150, 195))} kcal, a
          teaspoon of oil about {tspOil} kcal), adjust for the oil in the dish, and log every meal the same way. A good app does the
          maths for you.
        </p>
      </section>

      {/* Why hard */}
      <section className="border-y border-[#f1e4c8] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Why it feels hard</p>
          <h2 className={h2}>Why home-cooked Indian food is tricky to count</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Oil and ghee', `Every teaspoon of oil is about ${tspOil} kcal, and it hides inside the dish. Two kitchens can make the same sabzi with very different oil.`],
              ['Katori sizes', 'One house’s katori is another’s bowl. A “katori of dal” can be 100 g or 250 g.'],
              ['Roti sizes', 'A thin phulka and a big thick roti look like “one roti” but can differ by 60 kcal or more.'],
              ['Mixed dishes', 'Biryani, chole or kadhi have many ingredients. Recipes vary from home to home.'],
            ].map(([t, d]) => (
              <li key={t} className="rounded-2xl border border-[#f1e4c8] bg-[#fffbf2] p-6">
                <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-[#d97706]" />
                <h3 className="text-lg font-semibold">{t}</h3>
                <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{d}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-8 max-w-2xl text-[17px] leading-relaxed ${muted}`}>
            The good news: you don’t need to be exact. You need to be <b className={ink}>consistent</b>. If you count your dal the
            same way every day, your weekly average and your weight trend will still show if you are eating too much or too little.
          </p>
        </div>
      </section>

      {/* Servings */}
      <section id="servings" className="mx-auto w-full max-w-6xl scroll-mt-8 px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>Step 1</p>
        <h2 className={h2}>Count in servings: roti, katori, piece</h2>
        <p className={`mt-3 max-w-2xl text-lg leading-relaxed ${muted}`}>
          These are the servings RepUp uses. A katori here means about 150 g of dal, sabzi or rice. Weigh your own katori and roti
          once on a kitchen scale; after that, you can count without weighing.
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] [&>*]:min-w-0">
          <div className="overflow-hidden rounded-2xl border border-[#e7d8b8] bg-white">
            <div className={`grid grid-cols-[1fr_auto_auto] gap-x-4 bg-[#fef3c7] px-4 py-3 text-xs font-semibold uppercase ${muted}`}>
              <span>Food · serving</span>
              <span className="w-14 text-right">kcal</span>
              <span className="w-16 text-right">Protein</span>
            </div>
            <ul className="divide-y divide-[#f1e4c8]">
              {servings.map((s) => (
                <li key={s.slug + s.serving} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 px-4 py-3 text-[15px]">
                  <span className="min-w-0">
                    <F slug={s.slug}>{s.name}</F>
                    <span className={`block text-xs ${muted}`}>
                      {s.serving} ({s.grams} g)
                    </span>
                  </span>
                  <span className="w-14 text-right font-semibold tabular-nums">
                    {s.approx ? '~' : ''}
                    {fmt(s.kcal)}
                  </span>
                  <span className={`w-16 text-right tabular-nums ${muted}`}>{s.protein} g</span>
                </li>
              ))}
            </ul>
          </div>

          {rotiSizes.length > 0 && (
            <div className="flex flex-col gap-5 rounded-2xl border border-[#e7d8b8] bg-white p-6">
              <h3 className="text-xl font-semibold">Same roti, three sizes</h3>
              <div className="flex items-end justify-around gap-2" aria-hidden>
                {rotiSizes.map((r) => {
                  const d = Math.round(Math.sqrt(r.grams / 55) * 104);
                  return (
                    <div key={r.label} className="flex flex-col items-center gap-2">
                      <span
                        className="rounded-full border-2 border-[#b45309]/60 bg-[#f5d9a6]"
                        style={{ width: d, height: d, backgroundImage: 'radial-gradient(circle at 30% 35%, #c2803a55 2px, transparent 3px), radial-gradient(circle at 65% 60%, #c2803a55 2px, transparent 3px)' }}
                      />
                      <span className="text-sm font-semibold tabular-nums">{r.kcal} kcal</span>
                      <span className={`text-xs ${muted}`}>
                        {r.label} · {r.grams} g
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className={`text-[15px] leading-relaxed ${muted}`}>
                Thin phulkas are often closer to the small size; thick tawa rotis to the big one. Ghee on top adds about{' '}
                {kc('ghee', 5, 45)} kcal per teaspoon, so log it as{' '}
                <F slug="roti-with-ghee">roti with ghee</F> or add the ghee separately.
              </p>
            </div>
          )}
        </div>
        <p className={`mt-6 text-sm ${muted}`}>
          ~ = typical home recipe, the real number changes with oil and ingredients. See all foods in the{' '}
          <L href="/calories">Indian food calorie chart</L>.
        </p>
      </section>

      {/* Oil trick */}
      <section className="border-y border-[#f1e4c8] bg-[#1c1917] text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1fr_1.2fr] [&>*]:min-w-0">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#fbbf24] uppercase">Step 2</p>
            <h2 className={h2}>The oil and ghee trick</h2>
            <div className="mt-5 flex flex-col gap-4 text-[17px] leading-relaxed text-white/75">
              <p>
                Oil is where most of the guesswork is. One teaspoon is about {tspOil} kcal and one tablespoon about {tbspOil} kcal, and a
                sabzi can take anything from one to four tablespoons for the whole kadhai.
              </p>
              <p>
                <b className="text-white">Try this for one week:</b> measure the oil you pour into the kadhai with a spoon instead of
                pouring from the bottle. Divide it by the number of katoris the dish makes. You’ll quickly learn if your home cooking is
                “less”, “normal” or “extra” oil.
              </p>
              <p>
                Cutting just one teaspoon of oil per katori saves about {tspOil} kcal, with little change in taste. Non-stick pans and
                pressure-cooked dal help.
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#292524]">
            <div className="grid grid-cols-[1fr_repeat(3,3.6rem)] gap-x-2 px-4 py-3 text-xs font-semibold text-white/60 uppercase sm:grid-cols-[1fr_repeat(3,4.5rem)]">
              <span>1 katori (150 g)</span>
              {LEVELS.map((l) => (
                <span key={l} className={`text-right capitalize ${l === 'normal' ? 'text-[#fbbf24]' : ''}`}>
                  {l}
                </span>
              ))}
            </div>
            <ul className="divide-y divide-white/10">
              {oil.map((d) => (
                <li key={d.slug} className="grid grid-cols-[1fr_repeat(3,3.6rem)] items-center gap-x-2 px-4 py-3.5 text-[15px] sm:grid-cols-[1fr_repeat(3,4.5rem)]">
                  <Link href={`/calories/${d.slug}`} className="min-w-0 font-medium underline decoration-white/30 underline-offset-4 hover:decoration-[#fbbf24]">
                    {d.name}
                  </Link>
                  {d.kcal.map((k, i) => (
                    <span key={i} className={`text-right tabular-nums ${i === 1 ? 'font-semibold text-[#fbbf24]' : 'text-white/80'}`}>
                      ~{k}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
            <p className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-white/55">
              kcal per katori with less, normal or extra oil: the same three choices RepUp gives you for home-cooked dishes.
            </p>
          </div>
        </div>
      </section>

      {/* Eating out + quick estimates */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <p className={kick}>Step 3</p>
            <h2 className={h2}>Eating out and ordering in</h2>
            <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
              Restaurant food usually has more oil, butter and cream than the same dish at home. Log the closest dish, choose extra oil
              for rich gravies, and count breads and rice on their own.
            </p>
            <ul className="mt-8 divide-y divide-[#f1e4c8] rounded-2xl border border-[#e7d8b8] bg-white">
              {out.map((o) => (
                <li key={o.slug} className="flex items-center justify-between gap-3 px-4 py-3 text-[15px]">
                  <span className="min-w-0">
                    <F slug={o.slug}>{o.name}</F>
                    <span className={`block text-xs ${muted}`}>{o.serving}</span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums">
                    {o.approx ? '~' : ''}
                    {fmt(o.kcal)} <span className={`text-xs font-normal ${muted}`}>kcal</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className={`mt-4 text-sm ${muted}`}>Home-style recipe values; restaurant portions are often bigger and richer.</p>
          </div>
          <div>
            <p className={kick}>Step 4</p>
            <h2 className={h2}>Quick estimates when you can’t look it up</h2>
            <ul className="mt-8 flex flex-col gap-3">
              {[
                ['A plain roti', `about ${fmt(kc('roti-chapati-plain', 40, 106))} kcal; a plain paratha about ${fmt(kc('paratha-plain', 80, 260))}.`],
                ['A katori of rice', `about ${fmt(kc('rice-white-cooked', 150, 195))} kcal. A full plate (250 g) about ${fmt(kc('rice-white-cooked', 250, 325))}.`],
                ['A katori of dal', `about ${fmt(kc('dal-plain-cooked', 150, 135))} kcal plain, ${fmt(kc('dal-tadka-dal-fry', 150, 188))} with tadka.`],
                ['A katori of dry sabzi', 'about 100–200 kcal, mostly decided by the oil.'],
                ['A katori of paneer gravy', `about ${fmt(kc('kadai-paneer', 150, 285))}–${fmt(kc('paneer-butter-masala', 150, 345))} kcal.`],
                ['Fried snacks', `one samosa is about ${fmt(kc('samosa', 80, 248))} kcal; 4 pakoras about ${fmt(kc('pakora-bhajiya', 80, 243))}.`],
                ['Sweets', `one gulab jamun is about ${fmt(kc('gulab-jamun', 40, 133))} kcal; one piece of barfi about ${fmt(kc('barfi', 30, 121))}.`],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3 rounded-2xl border border-[#e7d8b8] bg-white p-4">
                  <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full bg-[#d97706]" />
                  <p className="text-[15px] leading-relaxed">
                    <b className="font-semibold">{t}:</b> <span className={muted}>{d}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Habit */}
      <section className="border-y border-[#f1e4c8] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className={kick}>Step 5</p>
          <h2 className={h2}>Make logging a habit, not a project</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, i) => (
              <li key={s.name} className="flex flex-col gap-2 rounded-2xl border border-[#f1e4c8] bg-[#fffbf2] p-5">
                <span className="text-sm font-bold text-[#d97706] tabular-nums">0{i + 1}</span>
                <h3 className="font-semibold">{s.name}</h3>
                <p className={`text-[15px] leading-relaxed ${muted}`}>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className={`mt-8 max-w-2xl text-[17px] leading-relaxed ${muted}`}>
            Not sure how many calories you need? Get a number from the <L href="/calorie-calculator">calorie calculator</L>. Trying to
            lose weight? See a sample <L href="/indian-diet-plan-for-weight-loss">Indian diet plan for weight loss</L> and{' '}
            <L href="/healthy-indian-snacks-for-weight-loss">healthy Indian snacks</L>.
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
          <h2 className={h2}>The counting, done for you</h2>
          <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
            RepUp is a free gym, running and calorie tracker with no ads. Switch to Food mode from the account menu and log your day
            by Breakfast, Lunch, Dinner and Snacks.
          </p>
          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[
              ['Indian servings', 'About 1,000 foods built in, with roti, katori and piece sizes, or type grams.'],
              ['Hindi / Hinglish search', 'Type dahi, anda, chawal or kela and find the food.'],
              ['Oil / ghee in it', 'Less, normal or extra for home-cooked dishes. Home food is marked ~ as an estimate.'],
              ['Same meal as yesterday', 'Eat the same breakfast every day? Copy it in one tap.'],
              ['Barcode for packets', 'Scan biscuits, oats or namkeen. Add a missing packet from its label once.'],
              ['Calories left', 'See kcal and protein left for the day against your target.'],
            ].map(([t, d]) => (
              <li key={t}>
                <h3 className="font-semibold">{t}</h3>
                <p className={`mt-1 text-[15px] leading-relaxed ${muted}`}>{d}</p>
              </li>
            ))}
          </ul>
          <p className={`mt-6 text-[15px] leading-relaxed ${muted}`}>
            More on the app on the <L href="/calorie-counter-app">calorie counter app</L> page.
          </p>
        </div>
      </section>

      <div className="border-t border-[#f1e4c8] bg-[#fafaf9]">
        <FaqSection faqs={FAQS} title="Counting calories in Indian food: questions" />
        <CtaBand title="Know what’s in your thali." body="Free calorie counter with Indian servings, oil levels and barcode scan. No ads." cta="Start counting free" />
      </div>
    </LandingShell>
  );
}
