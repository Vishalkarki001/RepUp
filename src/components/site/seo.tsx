import type { Metadata } from 'next';
import { FOUNDER, SITE_NAME, SITE_URL } from '@/lib/site';

export type Faq = { q: string; a: string };

/** The site's share picture (app/opengraph-image.tsx), for WhatsApp, X, LinkedIn… */
const SHARE_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'RepUp: free gym workout tracker. Log sets, reps and kg, then beat last time.',
};

/** Title, description, canonical URL and share-card data for one landing page. */
export function landingMetadata({
  path,
  title,
  description,
  keywords,
  locale = 'en_IN',
}: {
  path: string;
  /** Full title (no "| RepUp" is added). Aim for 50–60 characters, keyword first. */
  title: string;
  /** 140–160 characters: what the reader gets, with the main keyword. */
  description: string;
  keywords: string[];
  locale?: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    // A page's own openGraph replaces the site-wide one, so the share picture has to be named here too.
    openGraph: { type: 'website', siteName: SITE_NAME, url: path, title, description, locale, images: [SHARE_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE] },
  };
}

/**
 * Metadata for a page that has its own share picture (an opengraph-image file in its folder,
 * which Next.js puts in og:image). No twitter:image is set, so X uses that same picture.
 */
export function ownImageMetadata(args: Parameters<typeof landingMetadata>[0]): Metadata {
  const { path, title, description, keywords, locale = 'en_IN' } = args;
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    // No `images` key at all: an images entry (even undefined) would replace the page's opengraph-image file.
    openGraph: { type: 'website', siteName: SITE_NAME, url: path, title, description, locale },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/** Metadata for a blog post: like ownImageMetadata, but an "article" with its dates and author. */
export function articleMetadata({
  path,
  title,
  description,
  keywords,
  published,
  updated,
}: {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  published: string;
  updated: string;
}): Metadata {
  const m = ownImageMetadata({ path, title, description, keywords });
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: m.alternates,
    twitter: m.twitter,
    authors: [{ name: FOUNDER.name, url: `${SITE_URL}/about` }],
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      locale: 'en_IN',
      publishedTime: `${published}T09:00:00+05:30`,
      modifiedTime: `${updated}T09:00:00+05:30`,
      authors: [`${SITE_URL}/about`],
    },
  };
}

const abs = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;

/** schema.org data for the app itself. Only true facts: free, web/Android/iOS, no ratings. */
export function appLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: SITE_NAME,
    url: SITE_URL,
    description,
    applicationCategory: 'HealthApplication',
    applicationSubCategory: 'Workout tracker',
    operatingSystem: 'Web, Android, iOS',
    browserRequirements: 'Requires JavaScript. Installable as a PWA.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
    featureList: [
      'Weekly workout plan by day',
      'Log sets, reps and weight (kg or lb)',
      'Shows last time and a target for today (progressive overload)',
      'Progress charts and body-weight log',
      'Works offline, syncs across devices',
      'GPS running and walking tracker',
      'Calorie counter with Indian food, barcode scan, protein and macros',
      'Calories from a photo of your plate (AI estimate you can adjust)',
      'Water, weight and vitamins / minerals tracking',
    ],
  };
}

/** The site itself, so Google can show "RepUp" as the site name in results (homepage only). */
export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: ['RepUp app', 'RepUp workout tracker'],
    url: `${SITE_URL}/`,
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbLd(path: string, name: string, parent?: { path: string; name: string }) {
  const trail = [...(parent ? [parent] : []), ...(path === '/' ? [] : [{ path, name }])];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: SITE_NAME, item: abs('/') },
      ...trail.map((t, i) => ({ '@type': 'ListItem', position: i + 2, name: t.name, item: abs(t.path) })),
    ],
  };
}

/** schema.org BlogPosting: who wrote it (a real person with a public profile), when, and for which page. */
export function articleLd({
  path,
  title,
  description,
  published,
  updated,
  keywords,
  section,
}: {
  path: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  keywords: string[];
  section: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    url: abs(path),
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(path) },
    datePublished: `${published}T09:00:00+05:30`,
    dateModified: `${updated}T09:00:00+05:30`,
    inLanguage: 'en-IN',
    articleSection: section,
    keywords: keywords.join(', '),
    author: { '@type': 'Person', name: FOUNDER.name, jobTitle: `Founder of ${SITE_NAME}`, url: `${SITE_URL}/about`, sameAs: FOUNDER.links.map((l) => l.url) },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` } },
  };
}

/** schema.org Blog for /blog: the list of posts. */
export function blogLd(posts: { path: string; title: string; published: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_NAME} blog`,
    url: abs('/blog'),
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: abs(p.path), datePublished: `${p.published}T09:00:00+05:30` })),
  };
}

export function howToLd(name: string, steps: { name: string; text: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
  };
}

/** Renders schema.org JSON-LD. `<` is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
