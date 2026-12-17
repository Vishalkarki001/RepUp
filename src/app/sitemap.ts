import type { MetadataRoute } from 'next';
import { FOOD_PAGES } from '@/lib/food/pages';
import { BLOG_POSTS, blogPath } from '@/lib/blog';
import { BLOG_PATH, FOOD_PAGES_UPDATED, LANDING_PAGES, LEGAL_PAGES, PAGE_UPDATED, PRODUCT_PAGES, SITE_URL } from '@/lib/site';

/** A page's real last-change date (see PAGE_UPDATED), not "now": a date that moves on every request teaches Google to ignore it. */
const updated = (path: string) => new Date(`${PAGE_UPDATED[path] ?? FOOD_PAGES_UPDATED}T00:00:00+05:30`);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...LANDING_PAGES.map((p) => ({
      url: `${SITE_URL}${p.path === '/' ? '' : p.path}`,
      lastModified: updated(p.path),
      changeFrequency: 'monthly' as const,
      priority: p.path === '/' ? 1 : 0.8,
    })),
    ...PRODUCT_PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: updated(p.path), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${SITE_URL}${BLOG_PATH}`, lastModified: updated(BLOG_PATH), changeFrequency: 'weekly' as const, priority: 0.7 },
    ...BLOG_POSTS.map((p) => ({
      url: `${SITE_URL}${blogPath(p)}`,
      lastModified: new Date(`${p.updated}T00:00:00+05:30`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    // One page per food: "calories in roti", "paneer protein"…
    ...FOOD_PAGES.map((p) => ({
      url: `${SITE_URL}/calories/${p.slug}`,
      lastModified: new Date(`${FOOD_PAGES_UPDATED}T00:00:00+05:30`),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...LEGAL_PAGES.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: updated(p.path), changeFrequency: 'yearly' as const, priority: 0.2 })),
    { url: `${SITE_URL}/login`, lastModified: updated('/login'), changeFrequency: 'yearly', priority: 0.3 },
  ];
}
