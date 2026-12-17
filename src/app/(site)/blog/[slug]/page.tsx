import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleShell } from '@/components/site/article';
import { POST_BODIES } from '@/components/site/blog';
import { articleLd, articleMetadata, breadcrumbLd, faqLd } from '@/components/site/seo';
import { BLOG_POSTS, blogPath, blogPost } from '@/lib/blog';

/** /blog/[slug]: one post. Built at build time from src/lib/blog.ts; unknown slugs 404. */

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = blogPost((await params).slug);
  if (!p) return {};
  return articleMetadata({
    path: blogPath(p),
    title: p.metaTitle,
    description: p.description,
    keywords: p.keywords,
    published: p.published,
    updated: p.updated,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = blogPost((await params).slug);
  const body = p && POST_BODIES[p.slug];
  if (!p || !body) notFound();
  const Body = body.default;
  const path = blogPath(p);
  return (
    <ArticleShell
      post={p}
      toc={body.toc}
      faqs={body.faqs}
      jsonLd={[
        articleLd({ path, title: p.title, description: p.description, published: p.published, updated: p.updated, keywords: p.keywords, section: p.category }),
        breadcrumbLd(path, p.title, { path: '/blog', name: 'Blog' }),
        ...(body.faqs.length ? [faqLd(body.faqs)] : []),
      ]}
    >
      <Body />
    </ArticleShell>
  );
}
