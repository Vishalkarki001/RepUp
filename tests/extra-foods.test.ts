/** extra.json only adds foods: the old ones stay exactly as they were. */
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { describe, test } from 'node:test';
import { buildIndex, type CuratedMicro, type ExtraRow, type IndbRow } from '../src/lib/food/build-index';
import { believable, cleanMicro, searchFoods } from '../src/lib/food/core';
import { FOODS } from '../src/lib/food/foods';
import { localBoost } from '../src/lib/food/local';
import { normalizeText } from '../src/lib/search';

const json = <T>(file: string) => JSON.parse(readFileSync(new URL(`../src/lib/food/${file}`, import.meta.url), 'utf8')) as T;
const INDB = json<IndbRow[]>('indb.json');
const CURATED = json<CuratedMicro>('curated-micro.json');
const EXTRA = json<ExtraRow[]>('extra.json');
const before = buildIndex(FOODS, INDB, CURATED);
const after = buildIndex(FOODS, INDB, CURATED, EXTRA);
const added = after.slice(before.length);
const SAFE_TEXT = /^[\p{L}\p{M}\p{N} ()/,.&'’+%-]+$/u;

const oldNames = new Set<string>();
for (const [name, aliases] of FOODS) {
  oldNames.add(normalizeText(name));
  for (const a of aliases.split(',')) if (a.trim()) oldNames.add(normalizeText(a));
}
for (const [name] of INDB) oldNames.add(normalizeText(name));

describe('extra foods: nothing that was there changes', () => {
  test('the old foods come first, exactly as before (ids, names, numbers, servings, nutrients)', () => {
    assert.deepEqual(after.slice(0, before.length), before);
  });
  test('every new food was added (none dropped as a repeat)', () => assert.equal(added.length, EXTRA.length));
  test('every old food is still found by its own name, as high as before', () => {
    const moved: string[] = [];
    for (const s of before) {
      const rank = (list: typeof before) => searchFoods(list, s.food.name, 5, localBoost).findIndex((f) => f.id === s.food.id);
      const was = rank(before);
      if (was >= 0 && rank(after) !== was) moved.push(`${s.food.name}: ${was + 1} → ${rank(after) + 1}`);
    }
    assert.deepEqual(moved, []);
  });
  test('common searches still put the same food first', () => {
    const queries = ['roti', 'rice', 'dal', 'paneer', 'egg', 'chicken', 'milk', 'banana', 'apple', 'poha', 'idli', 'dosa', 'chai', 'curd', 'oats', 'bread', 'aloo paratha', 'rajma', 'chole', 'samosa', 'kela', 'anda', 'दाल', 'chapatti', 'panner', 'biryani', 'maggi', 'whey'];
    const first = (list: typeof before, q: string) => searchFoods(list, q, 1, localBoost)[0]?.name;
    const changed = queries.filter((q) => first(before, q) !== first(after, q)).map((q) => `${q}: ${first(before, q)} → ${first(after, q)}`);
    assert.deepEqual(changed, []);
  });
});

describe('extra foods: every new food', () => {
  test('there are at least 1,000 of them', () => assert.ok(EXTRA.length >= 1000, `only ${EXTRA.length}`));
  test('has its own id, never one of the old ones', () => {
    assert.ok(added.every((s) => s.food.id.startsWith('extra:')));
    assert.equal(new Set(after.map((s) => s.food.id)).size, after.length);
  });
  test('is not already in the app under the same name or other name', () => {
    const repeats = EXTRA.filter(([name]) => oldNames.has(normalizeText(name))).map(([name]) => name);
    assert.deepEqual(repeats, []);
  });
  test('kcal matches protein, carbs and fat', () => {
    for (const [name, , kcal, protein, carbs, fat] of EXTRA) assert.ok(believable({ kcal, protein, carbs, fat }), `${name}: ${kcal} kcal vs P${protein} C${carbs} F${fat}`);
  });
  test('names, other names and servings are plain text', () => {
    for (const [name, aliases, , , , , servings, flags] of EXTRA) {
      assert.ok(name.length <= 80 && SAFE_TEXT.test(name), name);
      for (const a of aliases.split(',').filter(Boolean)) assert.ok(a.length <= 40 && SAFE_TEXT.test(a), `${name}: ${a}`);
      assert.match(flags, /^[aol]*$/, name);
      for (const part of servings.split('|').filter(Boolean)) assert.match(part, /^[^:|]+:\d+(\.\d)?$/, `${name}: ${part}`);
    }
    for (const s of added) for (const v of s.food.servings) assert.ok(v.label && v.grams > 0 && v.grams <= 1000, `${s.food.name}: ${v.label}`);
  });
  test('other nutrients are all known and in range (none dropped by the app)', () => {
    for (const [name, , , , , , , , micro] of EXTRA) {
      if (!micro) continue;
      assert.deepEqual(cleanMicro(micro) ?? {}, micro, name);
    }
  });
  test('the file stays small (loaded only when food search opens)', () => {
    assert.ok(statSync(new URL('../src/lib/food/extra.json', import.meta.url)).size < 700_000);
  });
});
