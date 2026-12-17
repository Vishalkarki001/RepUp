/** Product landing pages and the blog: lists, public paths, and the SEO basics of every page file. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BLOG_POSTS, blogPath, relatedPosts } from '../src/lib/blog';
import { FOOD_PAGES } from '../src/lib/food/pages';
import { BLOG_PATH, LANDING_PAGES, MARKETING_PATHS, MARKETING_PREFIXES, PAGE_UPDATED, PRODUCT_PAGES } from '../src/lib/site';

const pageDir = (path: string) => `src/app/(site)${path}`;
const read = (f: string) => readFileSync(f, 'utf8');

/** The `title:` / `description:` strings of a page's metadata call (single-quoted, may wrap onto the next line). */
function metaField(src: string, field: 'title' | 'description') {
  const m = src.match(new RegExp(`${field}:\\s*\\n?\\s*'((?:[^'\\\\]|\\\\.)*)'`));
  return m?.[1].replace(/\\'/g, "'");
}

test('product pages: unique, public, dated, and not in the shared footer list', () => {
  const paths = PRODUCT_PAGES.map((p) => p.path);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    assert.match(path, /^\/[a-z0-9]+(-[a-z0-9]+)*$/, path);
    assert.ok(MARKETING_PATHS.includes(path), `${path} public`);
    assert.match(PAGE_UPDATED[path] ?? '', /^20\d\d-\d\d-\d\d$/, `${path} dated`);
    // Older pages' footer comes from LANDING_PAGES: new pages stay out of it so those pages don't change.
    assert.ok(!LANDING_PAGES.some((p) => (p.path as string) === path), `${path} not in LANDING_PAGES`);
  }
});

test('product pages: every page has its file, share picture, title, description and keywords', () => {
  for (const { path, accent } of PRODUCT_PAGES) {
    const page = `${pageDir(path)}/page.tsx`;
    assert.ok(existsSync(page), `${page} missing`);
    assert.ok(existsSync(`${pageDir(path)}/opengraph-image.tsx`), `${path} share picture missing`);
    const src = read(page);
    assert.match(src, /ownImageMetadata\(/, `${path}: use ownImageMetadata so its share picture is used`);
    assert.match(src, new RegExp(`path: PATH|path: '${path}'`), `${path}: canonical path`);
    assert.ok(src.includes(`'${path}'`), `${path}: PATH constant`);
    const title = metaField(src, 'title');
    const description = metaField(src, 'description');
    assert.ok(title && title.length >= 30 && title.length <= 70, `${path}: title length ${title?.length}`);
    assert.ok(description && description.length >= 110 && description.length <= 165, `${path}: description length ${description?.length}`);
    assert.match(src, /keywords: \[/, `${path}: keywords`);
    assert.match(src, /faqLd\(/, `${path}: FAQ schema`);
    assert.match(src, /breadcrumbLd\(/, `${path}: breadcrumb schema`);
    if (accent !== 'green') assert.match(src, new RegExp(`accent="${accent}"`), `${path}: accent ${accent}`);
    assert.ok(MARKETING_PREFIXES.some((x) => `${path}/opengraph-image-1a2b3c`.startsWith(x)), `${path}: share picture is public`);
    assert.ok(!src.includes('—'), `${path}: no em dashes (house style)`);
  }
});

test('blog: posts are unique, public, have bodies, and their numbers stay sane', () => {
  assert.ok(MARKETING_PATHS.includes(BLOG_PATH));
  assert.ok(MARKETING_PREFIXES.some((p) => '/blog/roti-vs-rice-calories'.startsWith(p)));
  assert.match(PAGE_UPDATED[BLOG_PATH] ?? '', /^20\d\d-\d\d-\d\d$/);
  const slugs = BLOG_POSTS.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  const productPaths = new Set<string>([...PRODUCT_PAGES.map((p) => p.path), ...LANDING_PAGES.map((p) => p.path)]);
  for (const p of BLOG_POSTS) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, p.slug);
    assert.ok(p.metaTitle.length >= 30 && p.metaTitle.length <= 65, `${p.slug}: metaTitle ${p.metaTitle.length}`);
    assert.ok(p.description.length >= 110 && p.description.length <= 165, `${p.slug}: description ${p.description.length}`);
    assert.ok(p.keywords.length >= 5, `${p.slug}: keywords`);
    assert.ok(p.updated >= p.published, `${p.slug}: dates`);
    assert.ok(productPaths.has(p.product.path), `${p.slug}: product page ${p.product.path} exists`);
    const body = `src/components/site/blog/${p.slug}.tsx`;
    assert.ok(existsSync(body), `${body} missing`);
    const src = read(body);
    for (const id of [...src.matchAll(/\{ id: '([a-z0-9-]+)'/g)].map((m) => m[1])) assert.ok(src.includes(`id="${id}"`), `${p.slug}: heading #${id}`);
    assert.ok(!/<h1[\s>]/.test(src), `${p.slug}: the layout has the only H1`);
    assert.ok(!src.includes('—'), `${p.slug}: no em dashes`);
    assert.ok(relatedPosts(p).every((r) => r.slug !== p.slug));
  }
});

test('internal links on new pages and posts point to pages that exist', () => {
  const known = new Set<string>([
    '/',
    '/about',
    '/privacy',
    '/terms',
    '/login',
    BLOG_PATH,
    ...LANDING_PAGES.map((p) => p.path),
    ...PRODUCT_PAGES.map((p) => p.path),
    ...BLOG_POSTS.map(blogPath),
  ]);
  const files = [
    ...PRODUCT_PAGES.map((p) => `${pageDir(p.path)}/page.tsx`),
    ...BLOG_POSTS.map((p) => `src/components/site/blog/${p.slug}.tsx`),
  ];
  const foodPages = new Set(FOOD_PAGES.map((p) => `/calories/${p.slug}`));
  for (const f of files) {
    for (const [, href] of read(f).matchAll(/href="(\/[^"#?]*)/g)) {
      assert.ok(known.has(href) || foodPages.has(href), `${f}: link to ${href} doesn't exist`);
    }
  }
});
