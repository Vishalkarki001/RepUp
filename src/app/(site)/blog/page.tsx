import Link from 'next/link';
import { PostGrid } from '@/components/site/article';
import { CtaBand, LandingShell } from '@/components/site/kit';
import { blogLd, breadcrumbLd, ownImageMetadata } from '@/components/site/seo';
import { SiteNav } from '@/components/site/SiteChrome';
import { BLOG_POSTS, blogPath } from '@/lib/blog';
import { LANDING_PAGES, PAGE_GROUPS, PRODUCT_PAGES } from '@/lib/site';

/**
 * /blog: the RepUp blog. New posts first, then every guide already on the
 * site (grouped like the footer) and the product pages, so readers and search
 * engines can reach all of them from one place.
 */

const PATH = '/blog';

const base = ownImageMetadata({
  path: PATH,
  title: 'RepUp Blog: Indian Food Calories, Protein, Gym & Running Guides',
  description:
    'Practical posts on Indian food calories, protein, reading labels, gym training and running, with numbers from RepUp’s food list and tests we really ran.',
  keywords: [
    'fitness blog India',
    'Indian food calories blog',
    'nutrition blog India',
    'calorie counting tips',
    'protein guide India',
    'gym and diet blog',
    'RepUp blog',
  ],
});

/** Same as the other pages, plus a link to the RSS feed so readers and crawlers find new posts. */
export const metadata = {
  ...base,
  alternates: { ...base.alternates, types: { 'application/rss+xml': [{ url: '/blog/feed.xml', title: 'RepUp blog' }] } },
};

const posts = [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published));

export default function BlogPage() {
  return (
    <LandingShell
      path={PATH}
      jsonLd={[
        blogLd(posts.map((p) => ({ path: blogPath(p), title: p.title, published: p.published }))),
        breadcrumbLd(PATH, 'Blog'),
      ]}
    >
      <header className="relative overflow-hidden bg-[#06120b] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: 'radial-gradient(60% 60% at 80% 20%, rgba(31,242,122,0.26), transparent 70%)' }}
        />
        <SiteNav className="relative" upClass="text-[#1ff27a]" loginClass="text-white/80 hover:text-white" ctaClass="bg-white text-[#06120b] hover:bg-white/90" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pt-8 pb-16 sm:px-6 md:pt-12 md:pb-20">
          <p className="text-sm font-semibold tracking-wide text-[#1ff27a] uppercase">The RepUp blog</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">
            Food, calories and training, with real numbers.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">
            Roti or rice, how much oil a tadka adds, what an AI photo check gets wrong. Short posts with numbers from RepUp’s food list
            and tests we ran ourselves.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">Latest posts</h2>
        <PostGrid posts={posts} className="mt-6" />
      </section>

      <section className="border-y border-[#e5e5e5] bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Guides</h2>
          <p className="mt-2 max-w-2xl text-[#525252]">Longer guides and free calculators: plans, diets and how-tos.</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PAGE_GROUPS.map((g) => (
              <div key={g.id}>
                <h3 className="mb-3 text-sm font-semibold">{g.label}</h3>
                <ul className="flex flex-col gap-2 text-[15px]">
                  {LANDING_PAGES.filter((p) => p.group === g.id && p.path !== '/').map((p) => (
                    <li key={p.path}>
                      <Link href={p.path} className="text-[#404040] hover:text-[#047a3a] hover:underline">
                        {p.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight">Inside RepUp’s food mode</h2>
        <p className="mt-2 max-w-2xl text-[#525252]">What each part of the calorie counter does, and who it’s for.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {PRODUCT_PAGES.map((p) => (
            <li key={p.path}>
              <Link
                href={p.path}
                className="inline-block rounded-full border border-[#e5e5e5] bg-white px-4 py-2 text-sm font-medium text-[#262626] hover:border-[#a3a3a3]"
              >
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Try RepUp free" body="Gym, running and food in one app. No ads, no paid tier." cta="Start free" />
    </LandingShell>
  );
}
