import Link from 'next/link';
import type { ReactNode } from 'react';
import { CtaBand, FaqSection, LandingShell } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, landingMetadata, type Faq } from '@/components/site/seo';
import { SIGNUP_HREF, SiteNav } from '@/components/site/SiteChrome';
import { amountFor, foodPage } from '@/lib/food/pages';

/**
 * /healthy-indian-snacks-for-weight-loss. Archetype "chai-stall chalkboard
 * menu": a dark green board hero with a framed chalk menu, then the snacks
 * served as a printed menu card with dotted leaders (kcal and protein as the
 * "prices"), and a "think twice" board for fried snacks.
 * Accent: chalk yellow #fde047 on board green #1f2d26; menu card on cream #fbfaf5.
 * Numbers come from RepUp's food list (same as /calories/<slug>).
 * Main keywords: healthy Indian snacks for weight loss, low calorie Indian
 * snacks, healthy evening snacks Indian, snacks for fat loss, high protein
 * Indian snacks.
 */

const PATH = '/healthy-indian-snacks-for-weight-loss';

export const metadata = landingMetadata({
  path: PATH,
  title: 'Healthy Indian Snacks for Weight Loss (kcal List) | RepUp',
  description:
    '20 healthy Indian snacks for weight loss with calories and protein per serving: roasted chana, makhana, sprouts, chaas, eggs, fruit, and which to limit.',
  keywords: [
    'healthy Indian snacks for weight loss',
    'low calorie Indian snacks',
    'healthy evening snacks Indian',
    'snacks for fat loss Indian',
    'high protein Indian snacks',
    'low calorie snacks under 100 calories India',
    'healthy snacks with chai',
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

const FAQS: Faq[] = [
  {
    q: 'What are the best healthy Indian snacks for weight loss?',
    a: 'Roasted chana, roasted makhana, sprouts or kala chana chaat, boiled eggs, Greek yogurt or curd, a fruit like guava or apple, chaas, and a moong dal chilla. They are filling for their calories, and many give some protein too.',
  },
  {
    q: 'How many calories should a snack be?',
    a: 'For most people losing weight, 100–200 kcal per snack works well, once or twice a day. Count snacks in your daily total; they are part of the plan, not extra.',
  },
  {
    q: 'Are peanuts and nuts good for weight loss?',
    a: 'They are healthy but calorie-dense: one handful (30 g) of peanuts is about 170 kcal. Keep to a small portion, like half a handful, and put it in a katori instead of eating from the packet.',
  },
  {
    q: 'Is makhana good for weight loss?',
    a: 'Roasted makhana is a good light snack: a bowl (25 g) is about 87 kcal. It stays light only if you roast it with very little ghee; makhana fried in lots of ghee or coated in masala from a packet has more calories.',
  },
  {
    q: 'What can I eat with evening chai instead of biscuits?',
    a: 'Try a handful of roasted chana, a bowl of roasted makhana, a khakhra, or a roasted papad. Also count the sugar in your chai: each teaspoon adds about 15 kcal.',
  },
  {
    q: 'Can I eat samosa or pakora while losing weight?',
    a: 'Yes, sometimes. A samosa is about 250 kcal, so plan for it: have it as your snack for the day and keep the rest of the day normal. It is the daily habit that matters, not one samosa.',
  },
];

type Item = [slug: string, label: string, grams: number];

const MENU: { title: string; note: string; items: Item[] }[] = [
  {
    title: 'Crunchy, with chai',
    note: 'Dry snacks you can carry to work.',
    items: [
      ['roasted-chana', 'Roasted chana, 1 handful', 30],
      ['makhana-roasted-plain', 'Roasted makhana, 1 bowl', 25],
      ['popcorn-plain', 'Plain popcorn, 1 bowl', 30],
      ['khakhra', 'Khakhra, 1', 15],
      ['papad-roasted', 'Roasted papad, 1', 12],
      ['peanuts', 'Peanuts, ½ handful', 15],
    ],
  },
  {
    title: 'Protein-rich',
    note: 'Fill you up the longest.',
    items: [
      ['egg-boiled', 'Boiled eggs, 2', 100],
      ['sprouts-moong', 'Sprouts chaat, 1 katori', 100],
      ['black-chana-boiled', 'Kala chana chaat, 1 katori', 100],
      ['greek-yogurt-plain-low-fat', 'Greek yogurt, 1 cup', 100],
      ['paneer', 'Paneer tikka (50 g paneer)', 50],
      ['moong-dal-chilla', 'Moong dal chilla, 1', 60],
      ['dhokla', 'Dhokla, 2 pieces', 60],
    ],
  },
  {
    title: 'Fruit and fresh',
    note: 'Sweet without the mithai.',
    items: [
      ['guava', 'Guava, 1', 100],
      ['apple', 'Apple, 1', 180],
      ['papaya', 'Papaya, 1 katori', 150],
      ['corn-on-the-cob-bhutta', 'Bhutta (corn), 1', 100],
    ],
  },
  {
    title: 'To drink',
    note: 'Sometimes you’re just thirsty.',
    items: [
      ['chaas-buttermilk', 'Chaas, 1 glass', 250],
      ['coconut-water', 'Coconut water, 1 glass', 250],
      ['chai-milk-no-sugar', 'Chai without sugar, 1 cup', 150],
    ],
  },
];

/** Think twice: [food], [instead]. */
const WATCH: [Item, Item][] = [
  [['samosa', '1 samosa', 80], ['roasted-chana', 'roasted chana, 1 handful', 30]],
  [['kachori', '1 kachori', 60], ['dhokla', 'dhokla, 2 pieces', 60]],
  [['pakora-bhajiya', '4 pakoras', 80], ['makhana-roasted-plain', 'roasted makhana, 1 bowl', 25]],
  [['namkeen-bhujia', 'Namkeen / bhujia, small bowl', 30], ['popcorn-plain', 'plain popcorn, 1 bowl', 30]],
  [['potato-chips', 'Chips, small pack', 28], ['khakhra', 'khakhra, 1', 15]],
  [['cream-biscuit', '3 cream biscuits', 36], ['guava', 'guava, 1', 100]],
  [['vada-pav', '1 vada pav', 130], ['sprouts-moong', 'sprouts chaat, 1 katori', 100]],
  [['jalebi', '2 jalebi', 40], ['papaya', 'papaya, 1 katori', 150]],
];

const muted = 'text-[#57534e]';
const h2 = 'text-3xl font-semibold tracking-tight text-balance sm:text-4xl';
const kick = 'mb-3 text-sm font-semibold tracking-wide text-[#3f6212] uppercase';

function F({ slug, children, light }: { slug: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      href={`/calories/${slug}`}
      className={
        light
          ? 'underline decoration-[#fde047]/40 underline-offset-4 hover:decoration-[#fde047]'
          : 'font-medium underline decoration-[#3f6212]/30 underline-offset-4 hover:decoration-[#3f6212]'
      }
    >
      {children}
    </Link>
  );
}

function L({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[#3f6212] underline decoration-[#3f6212]/40 underline-offset-4 hover:decoration-[#3f6212]">
      {children}
    </Link>
  );
}

export default function HealthyIndianSnacksPage() {
  const menu = MENU.map((s) => ({
    ...s,
    items: s.items.flatMap(([slug, label, grams]) => {
      const a = amt(slug, grams);
      return a ? [{ ...a, label }] : [];
    }),
  }));
  const count = menu.reduce((n, s) => n + s.items.length, 0);
  const board = [
    menu[0]?.items[0],
    menu[0]?.items[1],
    menu[1]?.items[1],
    menu[1]?.items[0],
    menu[3]?.items[0],
  ].filter((x): x is NonNullable<typeof x> => !!x);
  const watch = WATCH.flatMap(([[s, l, g], [is, il, ig]]) => {
    const a = amt(s, g);
    const b = amt(is, ig);
    return a && b ? [{ food: { ...a, label: l }, instead: { ...b, label: il } }] : [];
  });

  return (
    <LandingShell
      path={PATH}
      className="bg-[#fbfaf5] text-[#1c1917]"
      jsonLd={[
        appLd('Free calorie counter with Indian food: log snacks like roasted chana, makhana and samosa by piece or katori, and see calories left.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Healthy Indian snacks for weight loss'),
      ]}
    >
      {/* Hero: chalkboard */}
      <section className="relative overflow-hidden bg-[#1f2d26] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(60% 70% at 70% 30%, rgba(255,255,255,0.06), transparent 70%)' }}
        />
        <SiteNav
          className="relative"
          upClass="text-[#fde047]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-[#fde047] text-[#1f2d26] hover:bg-[#fef08a]"
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-16 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-14 md:pb-24 [&>*]:min-w-0">
          <div className="flex flex-col gap-6">
            <p className="w-fit rounded-full border border-[#fde047]/40 bg-[#fde047]/10 px-3 py-1 text-xs font-medium text-[#fef08a]">
              {count} snacks · kcal and protein for each
            </p>
            <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.3rem]">
              Healthy Indian snacks for <span className="text-[#fde047]">weight loss</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75">
              The 5 pm hunger is real. Here are Indian snacks that fill you up for about 40–160 kcal each, with the numbers, and the ones to keep
              for special days.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href={SIGNUP_HREF} className="rounded-xl bg-[#fde047] px-6 py-3.5 text-base font-semibold text-[#1f2d26] shadow-lg shadow-black/30 hover:bg-[#fef08a]">
                Count my snacks free
              </Link>
              <a href="#menu" className="rounded-xl border border-white/25 px-6 py-3.5 text-base font-semibold hover:bg-white/5">
                See the menu
              </a>
            </div>
          </div>

          <figure
            className="mx-auto w-full max-w-[380px] rounded-2xl border-[10px] border-[#7c5a3a] bg-[#2a3b32] p-5 shadow-2xl shadow-black/50 sm:p-6"
            aria-label={`Chalkboard: today’s snacks, ${board.map((b) => `${b.label} ${b.kcal} kcal`).join(', ')}`}
          >
            <p className="text-center text-sm font-semibold tracking-[0.25em] text-[#fde047] uppercase" aria-hidden>
              Today’s snacks
            </p>
            <p className="mb-4 text-center text-xs text-white/50" aria-hidden>
              kcal · protein
            </p>
            <ul className="flex flex-col gap-3" aria-hidden>
              {board.map((b) => (
                <li key={b.slug} className="flex items-end gap-2 text-[15px] text-white/90">
                  <span className="min-w-0 leading-snug">{b.label}</span>
                  <span className="mb-1.5 min-w-4 flex-1 border-b-2 border-dotted border-white/25" />
                  <span className="shrink-0 text-right tabular-nums">
                    <span className="font-semibold text-[#fde047]">{b.kcal}</span>
                    <span className="text-xs text-white/55"> · {b.protein} g</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-dashed border-white/20 pt-3 text-center text-xs text-white/55" aria-hidden>
              Samosa? {kc('samosa', 80, 248)} kcal. Plan it in.
            </p>
          </figure>
        </div>
      </section>

      {/* Short answer */}
      <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className={kick}>Short answer: which Indian snacks are best for weight loss?</h2>
        <p className="text-xl leading-relaxed sm:text-2xl">
          Roasted chana, roasted makhana, sprouts or kala chana chaat, boiled eggs, curd or Greek yogurt, fruit like guava or apple,
          and chaas. Keep snacks around 100–200 kcal, pick ones with protein or fibre so they keep you full, and save fried snacks,
          namkeen and biscuits for once in a while.
        </p>
      </section>

      {/* Menu card */}
      <section id="menu" className="scroll-mt-8 px-4 pb-16 sm:px-6 md:pb-20">
        <div className="mx-auto w-full max-w-5xl rounded-3xl border border-[#e7e2d3] bg-white px-5 py-10 shadow-sm sm:px-10 md:py-14">
          <p className={`${kick} text-center`}>The menu</p>
          <h2 className={`${h2} text-center`}>{count} healthy Indian snacks, with numbers</h2>
          <p className={`mx-auto mt-3 max-w-2xl text-center text-lg leading-relaxed ${muted}`}>
            kcal and protein per serving. Tap any snack for its full nutrition page.
          </p>
          <div className="mt-12 grid gap-x-14 gap-y-12 md:grid-cols-2">
            {menu.map((s) => (
              <div key={s.title}>
                <div className="mb-5 border-b-2 border-[#1f2d26] pb-2">
                  <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                  <p className={`text-sm ${muted}`}>{s.note}</p>
                </div>
                <ul className="flex flex-col gap-3.5">
                  {s.items.map((i) => (
                    <li key={i.slug} className="flex items-end gap-2 text-[15px]">
                      <span className="min-w-0 leading-snug">
                        <F slug={i.slug}>{i.label}</F>
                      </span>
                      <span aria-hidden className="mb-1.5 min-w-4 flex-1 border-b-2 border-dotted border-[#d6d0bd]" />
                      <span className="shrink-0 text-right tabular-nums">
                        <span className="font-semibold">
                          {i.approx ? '~' : ''}
                          {i.kcal}
                        </span>
                        <span className={`text-xs ${muted}`}> kcal · {i.protein} g</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={`mt-10 text-center text-sm ${muted}`}>
            From RepUp’s food list; ~ = home-made estimate. Paneer tikka uses plain paneer, so a little oil or marinade adds a bit.
          </p>
        </div>
      </section>

      {/* Think twice */}
      <section className="bg-[#1f2d26] text-white">
        <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 md:py-20">
          <p className="mb-3 text-sm font-semibold tracking-wide text-[#fde047] uppercase">Think twice</p>
          <h2 className={h2}>Snacks to keep for special days</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/70">
            Not banned, just heavy for their size. Fried snacks, namkeen and biscuits pack a lot of calories into a few bites. Here’s
            the number, and an easy swap.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {watch.map((w) => (
              <li key={w.food.slug} className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#2a3b32] p-5">
                <p className="flex items-baseline justify-between gap-3">
                  <F slug={w.food.slug} light>
                    {w.food.label}
                  </F>
                  <span className="shrink-0 text-lg font-semibold text-[#fca5a5] tabular-nums">{w.food.kcal} kcal</span>
                </p>
                <p className="text-sm text-white/65">
                  Try instead:{' '}
                  <F slug={w.instead.slug} light>
                    {w.instead.label}
                  </F>{' '}
                  <span className="text-[#fde047] tabular-nums">({w.instead.kcal} kcal)</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tips */}
      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <p className={kick}>How to snack</p>
        <h2 className={h2}>Snacking rules that help you lose weight</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Plan 1–2 snacks a day', 'About 100–200 kcal each, at the time you usually get hungry (often 11 am and 5 pm).'],
            ['Protein or fibre in every snack', 'Chana, sprouts, eggs, curd and fruit keep you full longer than biscuits or chips.'],
            ['Never eat from the packet', 'Put peanuts, namkeen or makhana in a small katori, then close the packet.'],
            ['Count the chai', `Each teaspoon of sugar is about ${kc('sugar', 4, 15)} kcal. Three cups with 2 tsp each adds up to about ${kc('sugar', 24, 93)} kcal a day.`],
            ['Water first', 'Thirst can feel like hunger. Have a glass of water or chaas, then decide.'],
            ['Carry your snack', 'Roasted chana, makhana or a fruit in your bag beats the office canteen and the station stall.'],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-[#e7e2d3] bg-white p-6">
              <span className="text-sm font-bold text-[#3f6212] tabular-nums">0{i + 1}</span>
              <h3 className="mt-1 text-lg font-semibold">{t}</h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${muted}`}>{d}</p>
            </li>
          ))}
        </ol>
        <div className={`mt-8 grid max-w-3xl gap-3 text-[16px] leading-relaxed ${muted}`}>
          <p>
            Snacks fit into a full day of eating: see the <L href="/indian-diet-plan-for-weight-loss">Indian diet plan for weight loss</L>{' '}
            for three sample days, and find your daily target with the <L href="/calorie-calculator">calorie calculator</L>.
          </p>
          <p>
            Want more protein from snacks? The <L href="/high-protein-vegetarian-indian-diet">high protein vegetarian diet</L> lists
            the best veg sources.
          </p>
          <p className="text-sm">
            Have diabetes, high blood pressure or another health condition? Ask your doctor or dietitian which snacks suit you; for
            example, fruit, chaat masala and namkeen can matter for sugar or salt.
          </p>
        </div>
      </section>

      {/* In RepUp */}
      <section className="border-y border-[#e7e2d3] bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.15fr] md:py-20 [&>*]:min-w-0">
          <div className="flex justify-center">
            <PhoneMock screen="food" theme="light" />
          </div>
          <div>
            <p className={kick}>Track it in RepUp (Food mode)</p>
            <h2 className={h2}>Log the snack, see what’s left</h2>
            <p className={`mt-3 text-lg leading-relaxed ${muted}`}>
              RepUp’s food diary has a Snacks section next to Breakfast, Lunch and Dinner. Log a handful of chana or one samosa and
              see the calories left for dinner. Free, no ads.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                ['Indian snacks built in', 'Chana, makhana, dhokla, samosa, pakora and more, by piece, bowl or handful.'],
                ['Barcode for packets', 'Scan namkeen, biscuits or protein bars; add a missing pack from its label once.'],
                ['Quick add', 'Know the calories? Type them in directly.'],
                ['Same as yesterday', 'Same 5 pm snack every day? Copy it in one tap.'],
              ].map(([t, d]) => (
                <li key={t}>
                  <h3 className="font-semibold">{t}</h3>
                  <p className={`mt-1 text-[15px] leading-relaxed ${muted}`}>{d}</p>
                </li>
              ))}
            </ul>
            <p className={`mt-6 text-[15px] leading-relaxed ${muted}`}>
              See every snack in the <L href="/calories">Indian food calorie chart</L>.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#fafaf9]">
        <FaqSection faqs={FAQS} title="Healthy Indian snacks: questions" />
        <CtaBand title="Snack smart. Count it in a second." body="Free calorie counter with Indian snacks, barcode scan and protein. No ads." cta="Start counting free" />
      </div>
    </LandingShell>
  );
}
