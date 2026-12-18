/**
 * Food from a photo: what the AI reports is checked before anyone sees it,
 * list foods are only used when they're the same kind of food, and only real
 * photos are accepted.
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { searchFoods } from '../src/lib/food/core';
import { localBoost, localIndex } from '../src/lib/food/local';
import {
  aiFood,
  aiFoodId,
  FOOD_PHOTO_SCHEMA,
  imageType,
  itemsFromAi,
  kcalAgrees,
  pickMatch,
  PHOTO_DAILY,
  PHOTO_MAX_ITEMS,
  shrinkSize,
  type AiPhotoItem,
  type PhotoItem,
} from '../src/lib/food/photo';

const rice: AiPhotoItem = {
  name: 'Rice (white, cooked)',
  search: 'rice',
  portion: '1 katori',
  grams: 150,
  liquid: false,
  kcal: 130,
  protein: 2.7,
  carbs: 28.2,
  fat: 0.3,
  serving_label: 'katori',
  serving_g: 150,
};
const report = (items: unknown[], is_food = true) => ({ is_food, items });

describe('itemsFromAi', () => {
  test('a good report becomes items (per 100 g, rounded)', () => {
    const [it] = itemsFromAi(report([{ ...rice, protein: 2.71, kcal: 130.4 }]));
    assert.equal(it.name, 'Rice (white, cooked)');
    assert.equal(it.grams, 150);
    assert.deepEqual(it.per100, { kcal: 130, protein: 2.7, carbs: 28.2, fat: 0.3 });
    assert.deepEqual(it.serving, { label: 'katori', grams: 150 });
  });

  test('not food, or nothing usable → no items', () => {
    assert.deepEqual(itemsFromAi(report([rice], false)), []);
    for (const bad of [null, undefined, 'rice', 42, [], {}, { is_food: true }, { is_food: true, items: 'rice' }]) assert.deepEqual(itemsFromAi(bad), [], String(bad));
  });

  test('impossible numbers are dropped', () => {
    const bad = [
      { ...rice, kcal: 2000 }, // too many calories
      { ...rice, kcal: 500 }, // doesn't match protein, carbs and fat
      { ...rice, protein: -1 },
      { ...rice, fat: Number.NaN },
      { ...rice, carbs: '28' },
      { ...rice, grams: 0 },
      { ...rice, grams: 5000 },
      { ...rice, grams: null },
    ];
    assert.deepEqual(itemsFromAi(report(bad)), []);
  });

  test('names: trimmed, must be a real name, no markup or links', () => {
    assert.equal(itemsFromAi(report([{ ...rice, name: '  Dal   tadka ' }]))[0].name, 'Dal tadka');
    assert.equal(itemsFromAi(report([{ ...rice, name: 'दाल चावल' }]))[0].name, 'दाल चावल');
    for (const name of ['', 'x', '<script>alert(1)</script>', 'Visit https://spam.example', 'Rice\u0000', 'Rice"; drop table', 42])
      assert.deepEqual(itemsFromAi(report([{ ...rice, name }])), [], String(name));
    assert.equal(itemsFromAi(report([{ ...rice, name: 'a'.repeat(300) }]))[0].name.length, 80);
  });

  test('bad search words or portion fall back safely', () => {
    const [it] = itemsFromAi(report([{ ...rice, search: '<b>', portion: 'javascript:alert(1)' }]));
    assert.equal(it.search, 'Rice (white, cooked)');
    assert.equal(it.portion, '');
  });

  test('a serving only when it makes sense', () => {
    assert.equal(itemsFromAi(report([{ ...rice, serving_g: 0 }]))[0].serving, undefined);
    assert.equal(itemsFromAi(report([{ ...rice, serving_label: null }]))[0].serving, undefined);
    assert.equal(itemsFromAi(report([{ ...rice, serving_label: 'g', serving_g: 1 }]))[0].serving, undefined);
  });

  test('plain water (no calories) is left out', () => {
    const items = itemsFromAi(report([rice, { ...rice, name: 'Water', search: 'water', liquid: true, grams: 200, kcal: 0, protein: 0, carbs: 0, fat: 0 }]));
    assert.deepEqual(items.map((i) => i.name), ['Rice (white, cooked)']);
  });

  test('drinks stay drinks', () => {
    const [it] = itemsFromAi(report([{ ...rice, name: 'Masala chai', search: 'chai', liquid: true, kcal: 60, protein: 2, carbs: 8, fat: 2.2 }]));
    assert.equal(it.liquid, true);
  });

  test('the same food twice is merged, and at most 8 foods', () => {
    const merged = itemsFromAi(report([rice, { ...rice, name: 'rice (White, Cooked)', grams: 100 }]));
    assert.equal(merged.length, 1);
    assert.equal(merged[0].grams, 250);
    const many = itemsFromAi(report(Array.from({ length: 30 }, (_, i) => ({ ...rice, name: `Food number ${i}` }))));
    assert.equal(many.length, PHOTO_MAX_ITEMS);
  });
});

describe('schema for the AI', () => {
  test('every field required, nothing extra (structured output)', () => {
    assert.equal(FOOD_PHOTO_SCHEMA.additionalProperties, false);
    assert.deepEqual([...FOOD_PHOTO_SCHEMA.required].sort(), Object.keys(FOOD_PHOTO_SCHEMA.properties).sort());
    const item = FOOD_PHOTO_SCHEMA.properties.items.items;
    assert.equal(item.additionalProperties, false);
    assert.deepEqual([...item.required].sort(), Object.keys(item.properties).sort());
  });
});

describe('AI foods', () => {
  test('one id per name', () => {
    assert.equal(aiFoodId('Rajma chawal'), 'ai:rajma-chawal');
    assert.equal(aiFoodId('  RAJMA   Chawal! '), 'ai:rajma-chawal');
    assert.equal(aiFoodId('Rice (white, cooked)'), 'ai:rice-white-cooked');
    assert.ok(aiFoodId('x'.repeat(200)).length <= 63);
  });
  test('the estimate as a food', () => {
    const [it] = itemsFromAi(report([{ ...rice, name: 'Rajma chawal' }]));
    const f = aiFood(it);
    assert.equal(f.kind, 'ai');
    assert.equal(f.id, 'ai:rajma-chawal');
    assert.deepEqual(f.servings, [{ label: 'katori', grams: 150 }]);
  });
});

describe('matching a photo food to our lists', () => {
  test('kcalAgrees', () => {
    assert.ok(kcalAgrees(130, 140));
    assert.ok(kcalAgrees(20, 55)); // light foods: within 40 kcal
    assert.ok(!kcalAgrees(130, 364)); // rice vs rice flour
    assert.ok(!kcalAgrees(100, 379)); // cooked oats vs dry oats
  });

  const item = (over: Partial<AiPhotoItem>): PhotoItem => itemsFromAi(report([{ ...rice, ...over }]))[0];
  const match = (over: Partial<AiPhotoItem>) => {
    const it = item(over);
    return pickMatch(it, searchFoods(localIndex(), it.name, 5, localBoost));
  };

  test('the full name decides, not the short search word (no "Egg biryani" for a boiled egg)', () => {
    assert.equal(match({ name: 'Boiled egg', search: 'egg', kcal: 155, protein: 12.6, carbs: 1.1, fat: 10.6 })?.name, 'Egg (boiled)');
    assert.equal(match({ name: 'Paneer butter masala', search: 'paneer', kcal: 230, protein: 8.5, carbs: 8, fat: 18.5 })?.name, 'Paneer butter masala');
    assert.equal(match({ name: 'Aloo jeera', search: 'aloo', kcal: 125, protein: 2.3, carbs: 18, fat: 5.3 })?.name, 'Jeera aloo');
  });

  test('common Indian foods find RepUp’s checked entry', () => {
    assert.equal(match({})?.name, 'Rice (white, cooked)');
    assert.equal(match({ name: 'Roti', search: 'roti', kcal: 264, protein: 8.7, carbs: 51, fat: 2.5 })?.name, 'Roti / chapati (plain)');
    assert.equal(match({ name: 'Dal tadka', search: 'dal tadka', kcal: 125, protein: 6, carbs: 15, fat: 4.6 })?.name, 'Dal tadka / dal fry');
    assert.equal(match({ name: 'Poha', search: 'poha', kcal: 170, protein: 3.4, carbs: 28, fat: 5 })?.name, 'Poha');
  });

  test('a different kind of food is not used (dry oats for a bowl of cooked oats)', () => {
    const m = match({ name: 'Oats porridge with milk', search: 'oats', kcal: 105, protein: 4, carbs: 15, fat: 3.2 });
    assert.ok(!m || !/dry/i.test(m.name), m?.name);
  });

  test('a drink only matches a drink', () => {
    assert.equal(pickMatch({ per100: { kcal: 130, protein: 2.7, carbs: 28, fat: 0.3 }, liquid: true }, searchFoods(localIndex(), 'rice', 5)), null);
  });
});

describe('only real photos', () => {
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0x10]);
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
  const webp = new Uint8Array([...'RIFF'].map((c) => c.charCodeAt(0)).concat([0, 0, 0, 0], [...'WEBP'].map((c) => c.charCodeAt(0))));
  test('JPG, PNG and WebP are recognised by their bytes', () => {
    assert.equal(imageType(jpg), 'image/jpeg');
    assert.equal(imageType(png), 'image/png');
    assert.equal(imageType(new Uint8Array(webp)), 'image/webp');
  });
  test('anything else is refused', () => {
    const text = (s: string) => new TextEncoder().encode(s);
    for (const b of [new Uint8Array(), text('<svg onload=alert(1)>'), text('%PDF-1.7'), text('GIF89a'), text('RIFF0000WAVE'), new Uint8Array([0xff, 0xd8])]) assert.equal(imageType(b), null);
  });
});

describe('shrinking on the phone', () => {
  test('long side at most 1024, shape kept, never enlarged', () => {
    assert.deepEqual(shrinkSize(4000, 3000), { width: 1024, height: 768 });
    assert.deepEqual(shrinkSize(3000, 4000), { width: 768, height: 1024 });
    assert.deepEqual(shrinkSize(800, 600), { width: 800, height: 600 });
    assert.deepEqual(shrinkSize(10000, 10), { width: 1024, height: 1 });
  });
});

test('daily limit is 10', () => assert.equal(PHOTO_DAILY, 10));
