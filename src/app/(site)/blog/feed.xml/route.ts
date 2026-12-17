import { BLOG_POSTS, blogPath } from '@/lib/blog';
import { FOUNDER, SITE_NAME, SITE_URL } from '@/lib/site';

/** /blog/feed.xml: RSS feed of the blog (feed readers, and search engines find new posts sooner). Built once at build time. */
export const dynamic = 'force-static';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rfc822 = (iso: string) => new Date(`${iso}T09:00:00+05:30`).toUTCString();

export function GET() {
  const posts = [...BLOG_POSTS].sort((a, b) => b.published.localeCompare(a.published));
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}${blogPath(p)}`;
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${esc(p.description)}</description>
      <category>${esc(p.category)}</category>
      <dc:creator>${esc(FOUNDER.name)}</dc:creator>
      <pubDate>${rfc822(p.published)}</pubDate>
    </item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${SITE_NAME} blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Indian food calories, protein, gym and running, with real numbers.</description>
    <language>en-in</language>
    <lastBuildDate>${rfc822(posts[0]?.updated ?? '2026-12-17')}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
