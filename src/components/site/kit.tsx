import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { cn } from 'cn';
import { ACCENTS, type Accent } from './accents';
import { JsonLd, type Faq } from './seo';
import { SIGNUP_HREF, SiteFooter, SiteNav } from './SiteChrome';
import { VisitBeacon } from './VisitBeacon';

/**
 * RepUp website design kit: one theme for every landing page.
 *
 * Brand: near-black hero (#06120b) with the green glow, RepUp Electric Green (#1ff27a /
 * #00c853 on white, always with near-black #04140a text) for actions, deep green
 * (#047a3a) for green-coloured text on white, calm near-white sections, Geist.
 * Colours are fixed hex values so pages look the same in light or dark system mode.
 */

export type { Accent } from './accents';

/** CSS variables for an accent (read by the kit's components with the green values as fallbacks). */
export function accentStyle(accent: Accent = 'green'): CSSProperties | undefined {
  if (accent === 'green') return undefined;
  return Object.fromEntries(Object.entries(ACCENTS[accent]).map(([k, v]) => [`--ac-${k}`, v])) as CSSProperties;
}

export const T = {
  ink: 'text-[#0a0a0a]',
  muted: 'text-[#525252]',
  brand: 'text-[#047a3a]',
  border: 'border-[#e5e5e5]',
} as const;

/** Inline link inside body text. */
export function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="font-medium text-[color:var(--ac-ink,#047a3a)] underline decoration-[#00b84f]/40 [[data-accent]_&]:decoration-[color:var(--ac-line)] underline-offset-4 hover:decoration-[color:var(--ac-ink,#00b84f)]">
      {children}
    </Link>
  );
}

/** Page wrapper: JSON-LD, page background, footer. Put <Hero/> first inside. */
export function LandingShell({
  path,
  jsonLd,
  lang,
  accent,
  className,
  children,
}: {
  path: string;
  jsonLd: object[];
  lang?: string;
  /** Highlight colour for this page (default: brand green). */
  accent?: Accent;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div lang={lang} data-accent={accent && accent !== 'green' ? accent : undefined} style={accentStyle(accent)} className={cn('min-h-dvh overflow-x-clip bg-[#fafafa] text-[#0a0a0a] [color-scheme:light]', className)}>
      <JsonLd data={jsonLd} />
      {children}
      <SiteFooter current={path} className="border-[#e5e5e5] bg-white" mutedClass="text-[#525252]" />
      <VisitBeacon />
    </div>
  );
}

/** Dark brand hero with the nav, H1, intro, buttons, tick list and a phone. */
export function Hero({
  kicker,
  title,
  intro,
  cta = 'Start tracking free',
  secondary,
  bullets = [],
  mock,
  variant = 'dark',
  children,
}: {
  /** Same brand, three moods: dark with a green glow, light with a green glow, or solid green. */
  variant?: 'dark' | 'light' | 'green';
  kicker: ReactNode;
  /** The H1. Wrap the punchline in <Hl> for the green highlight. */
  title: ReactNode;
  intro: ReactNode;
  cta?: string;
  secondary?: { href: string; label: string };
  bullets?: string[];
  /** Usually a <PhoneMock/>; dark theme reads best here. */
  mock?: ReactNode;
  /** Extra content under the bullets (e.g. a small note). */
  children?: ReactNode;
}) {
  const v = HERO[variant];
  return (
    <section className={cn('relative overflow-hidden', v.section)}>
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: variant === 'dark' ? `var(--ac-glow, ${v.glow})` : variant === 'light' ? `var(--ac-lglow, ${v.glow})` : v.glow }} />
      <SiteNav className="relative" upClass={v.up} loginClass={v.login} ctaClass={v.navCta} />
      <div
        className={cn(
          'relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pt-8 pb-20 sm:px-6 md:pt-14 md:pb-24 [&>*]:min-w-0',
          mock && 'md:grid-cols-[1.15fr_1fr]',
        )}
      >
        <div className="flex flex-col gap-6">
          <p className={cn('w-fit rounded-full border px-3 py-1 text-xs font-medium', v.kicker)}>{kicker}</p>
          <h1 className="text-4xl leading-[1.07] font-semibold tracking-tight text-balance sm:text-5xl md:text-[3.4rem]">{title}</h1>
          <div className={cn('max-w-xl text-lg leading-relaxed', v.intro)}>{intro}</div>
          <div className="flex flex-wrap gap-3">
            <Link href={SIGNUP_HREF} className={cn('rounded-xl px-6 py-3.5 text-base font-semibold', v.cta)}>
              {cta}
            </Link>
            {secondary && (
              <a href={secondary.href} className={cn('rounded-xl border px-6 py-3.5 text-base font-semibold', v.secondary)}>
                {secondary.label}
              </a>
            )}
          </div>
          {bullets.length > 0 && (
            <ul className={cn('flex flex-wrap gap-x-5 gap-y-2 text-sm', v.bullets)}>
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-1.5">
                  <span className={v.tick}>✓</span> {b}
                </li>
              ))}
            </ul>
          )}
          {children}
        </div>
        {mock && <div className="relative flex justify-center md:justify-end">{mock}</div>}
      </div>
    </section>
  );
}

const HERO = {
  dark: {
    section: 'bg-[color:var(--ac-hero,#06120b)] text-white',
    glow: 'radial-gradient(60% 60% at 75% 30%, rgba(31,242,122,0.30), transparent 70%), radial-gradient(40% 50% at 10% 90%, rgba(74,222,128,0.16), transparent 70%)',
    up: 'text-[#1ff27a]',
    login: 'text-white/80 hover:text-white',
    navCta: 'bg-white text-[#06120b] hover:bg-white/90',
    kicker: 'border-white/15 bg-white/5 text-white/80',
    intro: 'text-white/70',
    cta: 'bg-[#1ff27a] text-[#04140a] shadow-lg shadow-[#1ff27a]/25 hover:bg-[#4dff99]',
    secondary: 'border-white/20 text-white hover:bg-white/5',
    bullets: 'text-white/60',
    tick: 'text-[color:var(--ac-bright,#1ff27a)]',
  },
  light: {
    section: 'bg-[#fafafa] text-[#0a0a0a] border-b border-[#e5e5e5]',
    glow: 'radial-gradient(55% 60% at 80% 20%, rgba(31,242,122,0.30), transparent 70%), radial-gradient(40% 50% at 0% 100%, rgba(0,200,83,0.12), transparent 70%)',
    up: 'text-[#009a3e]',
    login: 'text-[#404040] hover:text-[#0a0a0a]',
    navCta: 'bg-[#06120b] text-white hover:bg-[#0f2418]',
    kicker: 'border-[#00c853]/40 bg-[#00c853]/10 text-[#047a3a] [[data-accent]_&]:border-[color:var(--ac-line)] [[data-accent]_&]:bg-[color:var(--ac-soft)] [[data-accent]_&]:text-[color:var(--ac-ink)]',
    intro: 'text-[#525252]',
    cta: 'bg-[#00c853] text-[#04140a] shadow-lg shadow-[#00c853]/30 hover:bg-[#00b84f]',
    secondary: 'border-[#d4d4d4] bg-white text-[#0a0a0a] hover:bg-[#f5f5f5]',
    bullets: 'text-[#525252]',
    tick: 'text-[color:var(--ac-ink,#00873a)]',
  },
  green: {
    section: 'bg-[#1ff27a] text-[#06120b]',
    glow: 'radial-gradient(60% 70% at 80% 10%, rgba(255,255,255,0.35), transparent 70%), radial-gradient(50% 60% at 0% 100%, rgba(0,184,79,0.35), transparent 70%)',
    up: 'text-[#064e2a]',
    login: 'text-[#06120b]/75 hover:text-[#06120b]',
    navCta: 'bg-[#06120b] text-white hover:bg-[#0f2418]',
    kicker: 'border-[#06120b]/20 bg-white/30 text-[#06120b]',
    intro: 'text-[#06120b]/80',
    cta: 'bg-[#06120b] text-[#1ff27a] shadow-lg shadow-black/20 hover:bg-[#0f2418]',
    secondary: 'border-[#06120b]/30 text-[#06120b] hover:bg-white/25',
    bullets: 'text-[#06120b]/75',
    tick: 'text-[#064e2a]',
  },
} as const;

/** Highlight inside the hero H1 (pass the same variant as the Hero). */
export function Hl({ children, variant = 'dark' }: { children: ReactNode; variant?: 'dark' | 'light' | 'green' }) {
  const c =
    variant === 'light'
      ? 'text-[color:var(--ac-ink,#009a3e)]'
      : variant === 'green'
        ? 'rounded-lg bg-[#06120b] px-2 text-[#1ff27a] [box-decoration-break:clone]'
        : 'text-[color:var(--ac-bright,#1ff27a)]';
  return <span className={c}>{children}</span>;
}

/**
 * The 40–60 word direct answer near the top: for readers in a hurry and for
 * AI answer engines. `label` is the question it answers.
 */
export function ShortAnswer({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="text-sm font-semibold tracking-wide text-[color:var(--ac-ink,#047a3a)] uppercase">{label}</h2>
      <div className="mt-3 text-xl leading-relaxed text-[#262626] sm:text-2xl">{children}</div>
    </section>
  );
}

/**
 * A page section. `tone`: plain (page grey), white (white band with borders),
 * dark (brand near-black). `width`: narrow for reading, wide for grids.
 */
export function Section({
  id,
  kicker,
  title,
  intro,
  tone = 'plain',
  width = 'wide',
  children,
  className,
}: {
  id?: string;
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  tone?: 'plain' | 'white' | 'dark';
  width?: 'narrow' | 'wide';
  children?: ReactNode;
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-8',
        tone === 'white' && 'border-y border-[#e5e5e5] bg-white',
        dark && 'bg-[color:var(--ac-hero,#06120b)] text-white',
        className,
      )}
    >
      <div className={cn('mx-auto w-full px-4 py-16 sm:px-6 md:py-20', width === 'narrow' ? 'max-w-3xl' : 'max-w-6xl')}>
        {kicker && (
          <p className={cn('mb-3 text-sm font-semibold tracking-wide uppercase', dark ? 'text-[color:var(--ac-bright,#4dff99)]' : 'text-[color:var(--ac-ink,#047a3a)]')}>
            {kicker}
          </p>
        )}
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {intro && <div className={cn('mt-3 max-w-2xl text-lg leading-relaxed', dark ? 'text-white/70' : 'text-[#525252]')}>{intro}</div>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

/** Body copy block with comfortable reading styles (paragraphs, lists, bold). */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'flex max-w-2xl flex-col gap-4 text-[17px] leading-relaxed text-[#404040] [&_b]:font-semibold [&_b]:text-[#0a0a0a] [&_h3]:mt-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#0a0a0a] [&_li]:pl-1 [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-5 [&_strong]:font-semibold [&_strong]:text-[#0a0a0a] [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-5',
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Numbered step cards (how-to). */
export function Steps({ steps, cols = 3 }: { steps: { title: string; body: ReactNode }[]; cols?: 2 | 3 | 4 }) {
  return (
    <ol className={cn('grid gap-4', cols === 2 ? 'md:grid-cols-2' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3')}>
      {steps.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3 rounded-2xl border border-[#e5e5e5] bg-white p-6">
          <span className="text-sm font-semibold text-[color:var(--ac-ink,#047a3a)] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="text-lg font-semibold">{s.title}</h3>
          <div className="leading-relaxed text-[#525252]">{s.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** Grid of small titled cards (features, tips, benefits). */
export function Cards({
  items,
  cols = 3,
}: {
  items: { title: string; body: ReactNode; tag?: string }[];
  cols?: 2 | 3 | 4;
}) {
  return (
    <ul className={cn('grid gap-4', cols === 2 ? 'md:grid-cols-2' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3')}>
      {items.map((it) => (
        <li key={it.title} className="flex flex-col gap-2 rounded-2xl border border-[#e5e5e5] bg-white p-6">
          {it.tag && (
            <span className="w-fit rounded-full bg-[#00c853]/10 [[data-accent]_&]:bg-[color:var(--ac-soft)] px-2.5 py-0.5 text-xs font-semibold text-[color:var(--ac-ink,#047a3a)]">{it.tag}</span>
          )}
          <h3 className="text-lg font-semibold">{it.title}</h3>
          <div className="text-[15px] leading-relaxed text-[#525252]">{it.body}</div>
        </li>
      ))}
    </ul>
  );
}

/** A workout day: title, muscles, and exercise rows with sets × reps. */
export function PlanCard({
  title,
  subtitle,
  rows,
  featured,
}: {
  title: string;
  subtitle?: string;
  rows: [exercise: string, setsReps: string][];
  featured?: boolean;
}) {
  return (
    <div className={cn('overflow-hidden rounded-2xl border bg-white', featured ? 'border-[#00c853] ring-1 ring-[#00c853]' : 'border-[#e5e5e5]')}>
      <div className={cn('px-5 py-4', featured ? 'bg-[#00c853] text-[#04140a]' : 'bg-[#ecfdf3]')}>
        <h3 className="text-lg font-semibold">{title}</h3>
        {subtitle && <p className={cn('text-sm', featured ? 'text-[#04140a]/75' : 'text-[#047a3a]')}>{subtitle}</p>}
      </div>
      <ul className="divide-y divide-[#ededed]">
        {rows.map(([name, sr]) => (
          <li key={name} className="flex items-center justify-between gap-3 px-5 py-3 text-[15px]">
            <span className="font-medium">{name}</span>
            <span className="shrink-0 font-semibold text-[#404040] tabular-nums">{sr}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Responsive table that scrolls sideways on small phones. `highlight` = column index to tint green. */
export function DataTable({
  head,
  rows,
  highlight,
  caption,
  minWidth = 520,
}: {
  head: ReactNode[];
  rows: ReactNode[][];
  highlight?: number;
  caption?: ReactNode;
  minWidth?: number;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <div className="overflow-x-auto rounded-2xl border border-[#e5e5e5] bg-white">
        <table className="w-full text-left text-sm" style={{ minWidth }}>
          <thead className="bg-[#f5f5f5] text-[#404040]">
            <tr>
              {head.map((h, i) => (
                <th key={i} scope="col" className={cn('p-4 font-semibold', i === highlight && 'text-[color:var(--ac-ink,#047a3a)]')}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ededed]">
            {rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) =>
                  ci === 0 ? (
                    <th key={ci} scope="row" className="p-4 font-medium">
                      {c}
                    </th>
                  ) : (
                    <td key={ci} className={cn('p-4 text-[#525252] tabular-nums', ci === highlight && 'font-semibold text-[color:var(--ac-ink,#047a3a)]')}>
                      {c}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="text-xs text-[#737373]">{caption}</figcaption>}
    </figure>
  );
}

/** Highlighted note box. `tone="tip"` green, `tone="note"` neutral. */
export function Callout({ title, children, tone = 'tip' }: { title?: ReactNode; children: ReactNode; tone?: 'tip' | 'note' }) {
  return (
    <aside
      className={cn(
        'rounded-2xl border p-5 text-[15px] leading-relaxed',
        tone === 'tip' ? 'border-[#00c853]/25 [[data-accent]_&]:border-[color:var(--ac-line)] bg-[color:var(--ac-tint,#ecfdf3)] text-[color:var(--ac-deep,#052e1a)]' : 'border-[#e5e5e5] bg-[#f5f5f5] text-[#404040]',
      )}
    >
      {title && <p className="mb-1 font-semibold">{title}</p>}
      {children}
    </aside>
  );
}

/** Phone on one side, text on the other (white band). */
export function Split({
  id,
  kicker,
  title,
  mock,
  children,
  reverse,
}: {
  id?: string;
  kicker?: ReactNode;
  title: ReactNode;
  mock: ReactNode;
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-8 border-y border-[#e5e5e5] bg-white">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_1.2fr] md:py-20 [&>*]:min-w-0">
        <div className={cn(reverse && 'md:order-2')}>{mock}</div>
        <div>
          {kicker && <p className="mb-3 text-sm font-semibold tracking-wide text-[color:var(--ac-ink,#047a3a)] uppercase">{kicker}</p>}
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** FAQ list (details/summary). Pass the same array to faqLd(). */
export function FaqSection({ faqs, title = 'Questions' }: { faqs: Faq[]; title?: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 md:py-20">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <div className="mt-8 divide-y divide-[#e5e5e5] rounded-2xl border border-[#e5e5e5] bg-white">
        {faqs.map((f) => (
          <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
              <h3>{f.q}</h3>
              <span className="text-xl text-[#a3a3a3] transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-[#525252]">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Closing call to action band. */
export function CtaBand({
  title,
  body,
  cta = 'Start tracking free',
}: {
  title: ReactNode;
  body?: ReactNode;
  cta?: string;
}) {
  return (
    <section className="px-4 pb-20 sm:px-6">
      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-5 overflow-hidden rounded-3xl bg-[color:var(--ac-hero,#06120b)] px-6 py-16 text-center text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'var(--ac-cta, radial-gradient(50% 80% at 50% 0%, rgba(31,242,122,0.3), transparent 70%))' }}
        />
        <h2 className="relative text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {body && <p className="relative max-w-lg text-white/70">{body}</p>}
        <Link href={SIGNUP_HREF} className="relative rounded-xl bg-[#1ff27a] px-7 py-3.5 font-semibold text-[#04140a] hover:bg-[#4dff99]">
          {cta}
        </Link>
      </div>
    </section>
  );
}
