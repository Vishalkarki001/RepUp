/**
 * Tell Bing (and the other IndexNow search engines: Yandex, Seznam, Naver)
 * about new or changed pages, so they're read in hours instead of weeks.
 * Google doesn't use IndexNow; it reads the sitemap.
 *
 *   node scripts/indexnow.mjs                      every page in the live sitemap
 *   node scripts/indexnow.mjs /about /bmi-calculator   just these pages
 *
 * Run it after a deploy is live. The key below isn't a secret: it's also the
 * public file public/8f2ae5cd43519b2e17a52b87ba462188.txt, which proves the site is ours.
 */
const SITE = (process.env.SITE_URL || 'https://getrepup.vercel.app').replace(/\/$/, '');
const KEY = '8f2ae5cd43519b2e17a52b87ba462188';

const keyFile = await fetch(`${SITE}/${KEY}.txt`);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY) {
  console.error(`The key file ${SITE}/${KEY}.txt isn't live yet. Push and wait for the deploy, then run this again.`);
  process.exit(1);
}

const paths = process.argv.slice(2);
let urls;
if (paths.length) {
  urls = paths.map((p) => (p.startsWith('http') ? p : `${SITE}${p.startsWith('/') ? '' : '/'}${p}`));
} else {
  const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}
urls = [...new Set(urls)].filter((u) => u.startsWith(SITE)).slice(0, 10000);
if (!urls.length) {
  console.error('No pages to send.');
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
});
// 200 = received, 202 = received (key being checked). 403 / 422 = key or URL problem.
console.log(`IndexNow: sent ${urls.length} page(s), answer ${res.status} ${res.statusText}`);
if (res.status >= 300) {
  console.error(await res.text());
  process.exit(1);
}
