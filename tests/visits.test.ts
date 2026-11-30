/**
 * Visit counting for the admin "Visitors" section: where people came from,
 * their device, bots left out, and only real page paths kept.
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { cleanPath, deviceOf, indiaDay, isBot, sourceOf } from '../src/lib/visits';

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const TABLET = 'Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

describe('sourceOf', () => {
  test('a ?from= tag wins, with short names understood', () => {
    assert.equal(sourceOf('https://www.google.com/', 'insta'), 'Instagram');
    assert.equal(sourceOf('', 'WA'), 'WhatsApp');
    assert.equal(sourceOf('', 'reel-5'), 'reel-5');
    assert.equal(sourceOf('', '<script>'), 'script');
  });
  test('websites get one name each', () => {
    assert.equal(sourceOf('https://www.google.co.in/', ''), 'Google');
    assert.equal(sourceOf('android-app://com.google.android.googlequicksearchbox/', ''), 'Google');
    assert.equal(sourceOf('https://gemini.google.com/app', ''), 'Gemini');
    assert.equal(sourceOf('https://l.instagram.com/?u=x', ''), 'Instagram');
    assert.equal(sourceOf('https://m.facebook.com/', ''), 'Facebook');
    assert.equal(sourceOf('https://t.co/abc', ''), 'X (Twitter)');
    assert.equal(sourceOf('https://chatgpt.com/', ''), 'ChatGPT');
    assert.equal(sourceOf('https://www.reddit.com/r/fitness', ''), 'Reddit');
    assert.equal(sourceOf('https://someblog.in/post', ''), 'someblog.in');
  });
  test('no referrer, a broken one, or our own site → Direct', () => {
    assert.equal(sourceOf('', ''), 'Direct');
    assert.equal(sourceOf(null, null), 'Direct');
    assert.equal(sourceOf('not a url', ''), 'Direct');
    assert.equal(sourceOf('https://getrepup.vercel.app/workout-log', '', 'getrepup.vercel.app'), 'Direct');
  });
});

test('deviceOf: phone, tablet, computer', () => {
  assert.equal(deviceOf(IPHONE), 'mobile');
  assert.equal(deviceOf(ANDROID), 'mobile');
  assert.equal(deviceOf(TABLET), 'tablet');
  assert.equal(deviceOf(MAC), 'desktop');
});

test('isBot: crawlers, scripts and test browsers are left out; people are not', () => {
  for (const ua of ['Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', 'curl/8.4.0', 'python-requests/2.31', 'Mozilla/5.0 HeadlessChrome/131.0', '', 'x'])
    assert.equal(isBot(ua), true, ua);
  for (const ua of [IPHONE, ANDROID, MAC]) assert.equal(isBot(ua), false, ua);
});

test('cleanPath: our paths only, no query, lower case', () => {
  assert.equal(cleanPath('/Workout-Log?x=1#top'), '/workout-log');
  assert.equal(cleanPath('/calories/roti-chapati-plain/'), '/calories/roti-chapati-plain');
  assert.equal(cleanPath('/'), '/');
  assert.equal(cleanPath('https://evil.com/'), null);
  assert.equal(cleanPath('/<script>'), null);
  assert.equal(cleanPath('/' + 'a'.repeat(300)), null);
  assert.equal(cleanPath(42), null);
});

test('indiaDay: the India date (UTC+5:30)', () => {
  assert.equal(indiaDay(new Date('2026-11-30T18:29:00Z')), '2026-11-30');
  assert.equal(indiaDay(new Date('2026-11-30T18:31:00Z')), '2026-12-01');
});
