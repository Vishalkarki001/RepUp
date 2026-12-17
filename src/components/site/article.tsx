import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from 'cn';
import { blogPath, longDate, relatedPosts, type BlogPost } from '@/lib/blog';
import { FOUNDER } from '@/lib/site';
import { CtaBand, FaqSection, LandingShell } from './kit';
import { SiteNav } from './SiteChrome';
import type { Faq } from './seo';

/**
 * Blog post layout: a short accent-coloured header with a real byline, a
 * reading column with a "On this page" list beside it, then the related RepUp
 * page, questions, more posts and the sign-up band.
 */

export type TocItem = { id: string; label: string };

export function ArticleShell({
  post,
  jsonLd,
  toc,
  faqs,
  children,
}: {
  post: BlogPost;
  jsonLd: object[];
  toc: TocItem[];
  faqs: Faq[];
  children: ReactNode;
}) {
  const more = relatedPosts(post);
  return (
    <LandingShell path={blogPath(post)} jsonLd={jsonLd} accent={post.accent}>
      <header className="relative overflow-hidden bg-[color:var(--ac-hero,#06120b)] text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'var(--ac-glow, radial-gradient(60% 60% at 75% 30%, rgba(31,242,122,0.30), transparent 70%))' }} />
        <SiteNav
          className="relative"
          upClass="text-[#1ff27a]"
          loginClass="text-white/80 hover:text-white"
          ctaClass="bg-white text-[#06120b] hover:bg-white/90"
        />
        <div className="relative mx-auto w-full max-w-3xl px-4 pt-6 pb-14 sm:px-6 md:pt-10 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/60">
            <Link href="/blog" className="hover:text-white hover:underline">
              Blog
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-[color:var(--ac-bright,#1ff27a)]">{post.category}</span>
          </nav>
          <h1 className="text-[2rem] leading-[1.12] font-semibold tracking-tight text-balance sm:text-[2.6rem]">{post.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">{post.description}</p>
          <Byline post={post} />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-8 flex flex-col gap-2 text-sm">
            <p className="mb-1 font-semibold text-[#0a0a0a]">On this page</p>
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="leading-snug text-[#525252] hover:text-[color:var(--ac-ink,#047a3a)]">
                {t.label}
              </a>
            ))}
          </nav>
        </aside>
        <article className="min-w-0">
          <details className="mb-8 rounded-2xl border border-[#e5e5e5] bg-white p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold">On this page</summary>
            <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 text-sm text-[#525252]">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="hover:underline">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </details>
          <div className={ARTICLE_TYPE}>{children}</div>
          <TryIt post={post} />
        </article>
      </div>

      {faqs.length > 0 && <FaqSection faqs={faqs} />}

      <section className="border-t border-[#e5e5e5] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Read next</h2>
          <PostGrid posts={more} className="mt-6" />
        </div>
      </section>

      <div className="pt-16">
        <CtaBand title="Log your food in seconds" body="Search, scan a barcode or take a photo of your plate. Free, no ads." cta="Start free" />
      </div>
    </LandingShell>
  );
}

/** Reading styles for a post body: headings, paragraphs, lists, tables, quotes. */
const ARTICLE_TYPE = cn(
  'flex max-w-[680px] flex-col gap-5 text-[18px] leading-[1.75] text-[#333]',
  '[&_h2]:mt-8 [&_h2]:scroll-mt-8 [&_h2]:text-[1.65rem] [&_h2]:leading-tight [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-[#0a0a0a]',
  '[&_h3]:mt-3 [&_h3]:scroll-mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#0a0a0a]',
  '[&_b]:font-semibold [&_b]:text-[#0a0a0a] [&_strong]:font-semibold [&_strong]:text-[#0a0a0a]',
  '[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6 [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-6 [&_li]:pl-1',
  '[&_blockquote]:border-l-4 [&_blockquote]:border-[color:var(--ac-bright,#1ff27a)] [&_blockquote]:pl-5 [&_blockquote]:text-[#404040] [&_blockquote]:italic',
  '[&_figure]:my-2 [&_table]:text-[15px] [&_table]:leading-normal',
);

function Byline({ post }: { post: BlogPost }) {
  const same = post.updated === post.published;
  return (
    <div className="mt-8 flex items-center gap-3 text-sm">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 font-semibold text-white ring-1 ring-white/20" aria-hidden>
        {FOUNDER.name
          .split(' ')
          .map((w) => w[0])
          .join('')}
      </span>
      <div className="leading-snug">
        <p>
          <Link href="/about" rel="author" className="font-semibold text-white hover:underline">
            {FOUNDER.name}
          </Link>
          <span className="text-white/60"> · builds RepUp</span>
        </p>
        <p className="text-white/60">
          <time dateTime={post.published}>{longDate(post.published)}</time>
          {!same && (
            <>
              {' · updated '}
              <time dateTime={post.updated}>{longDate(post.updated)}</time>
            </>
          )}
          {` · ${post.readMins} min read`}
        </p>
      </div>
    </div>
  );
}

function TryIt({ post }: { post: BlogPost }) {
  return (
    <aside className="mt-12 flex max-w-[680px] flex-col gap-3 rounded-2xl border border-[color:var(--ac-line,rgba(0,200,83,0.25))] bg-[color:var(--ac-tint,#ecfdf3)] p-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-[color:var(--ac-ink,#047a3a)]">Try it in RepUp</p>
        <p className="mt-1 text-[17px] font-semibold text-[#0a0a0a]">{post.product.label}</p>
      </div>
      <Link
        href={post.product.path}
        className="w-fit shrink-0 rounded-xl bg-[#06120b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f2418]"
      >
        See how it works →
      </Link>
    </aside>
  );
}

/** Cards linking to posts (blog home and "Read next"). */
export function PostGrid({ posts, className }: { posts: BlogPost[]; className?: string }) {
  return (
    <ul className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {posts.map((p) => (
        <li key={p.slug}>
          <Link
            href={blogPath(p)}
            className="group flex h-full flex-col gap-3 rounded-2xl border border-[#e5e5e5] bg-white p-6 transition-colors hover:border-[#a3a3a3]"
          >
            <span className="flex items-center gap-2 text-xs font-semibold text-[#525252]">
              <span className="size-2 rounded-full" style={{ background: DOT[p.accent] }} aria-hidden />
              {p.category} · {p.readMins} min
            </span>
            <span className="text-lg leading-snug font-semibold text-[#0a0a0a] group-hover:underline">{p.title}</span>
            <span className="text-[15px] leading-relaxed text-[#525252]">{p.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const DOT: Record<BlogPost['accent'], string> = {
  green: '#00c853',
  orange: '#f97316',
  blue: '#3b82f6',
  violet: '#8b5cf6',
  rose: '#f43f5e',
  teal: '#14b8a6',
};
