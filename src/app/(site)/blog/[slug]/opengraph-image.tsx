import { SHARE_SIZE, shareImage } from '@/components/site/share-image';
import { BLOG_POSTS, blogPost } from '@/lib/blog';

export const alt = 'A RepUp blog post';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = blogPost((await params).slug);
  return shareImage({ kicker: `RepUp blog · ${p?.category ?? 'Food'}`, title: p?.title ?? 'RepUp blog', accent: p?.accent });
}
