/** Food search by AI: when it's asked, what of its answer is kept, and that many people at once share one AI call. */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  AI_SEARCH_MAX_ITEMS,
  AI_SEARCH_PER_MINUTE,
  createAiSearch,
  FOOD_SEARCH_SCHEMA,
  foodsFromAiSearch,
  knownFood,
  searchKey,
  type AiQueryState,
  type AiSearchStore,
} from '../src/lib/food/ai-search';
import { foodWords, searchFoods, strongMatch, type Food, type Searchable } from '../src/lib/food/core';
import { localBoost, localIndex } from '../src/lib/food/local';
import { search } from '../src/lib/search';

const index = localIndex();
const byName = (name: string) => index.find((s) => s.food.name === name)!;
const item = (o: Record<string, unknown> = {}) => ({
  name: 'Chana rajma dal',
  brand: null,
  liquid: false,
  kcal: 127,
  protein: 6.3,
  carbs: 16,
  fat: 4.1,
  fiber: 5,
  sugar: 1.5,
  sodium: 300,
  serving_label: 'katori',
  serving_g: 150,
  ...o,
});

describe('when the AI is asked', () => {
  test('the same search however it is typed', () => {
    assert.equal(searchKey('Rajma and Chana'), searchKey('chana rajma'));
    assert.equal(searchKey('2 aloo paratha'), searchKey('aalu paratha 100g'));
    assert.equal(searchKey('ki and 2'), '');
  });

  test('a near spelling of another food is not a match', () => {
    assert.equal(strongMatch('chana rajma', byName('Rajma chawal')), false);
    assert.equal(strongMatch('chana and rajma cooked dal', byName('Chana and rajma dal (cooked)')), true);
  });

  test('real matches still count: typos, Hindi names, "ki sabzi", amounts', () => {
    const top = (q: string) => searchFoods(index, q, 10, localBoost).some((f) => strongMatch(q, index.find((s) => s.food.id === f.id)!));
    for (const q of ['panner', 'roti', 'dal', 'chiken biryani', 'aloo gobhi ki sabzi', '2 roti', 'kela', 'anda', 'दाल', 'masala dosa', 'poha'])
      assert.ok(top(q), q);
  });

  test('a made-up food has no match, so the AI is asked', () => {
    const q = 'zorblax pakoda';
    assert.equal(
      searchFoods(index, q, 10, localBoost).some((f) => strongMatch(q, index.find((s) => s.food.id === f.id)!)),
      false,
    );
  });
});

describe('what of the AI answer is kept', () => {
  test('a believable food per 100 g, marked as an AI estimate', () => {
    const [f] = foodsFromAiSearch({ is_food: true, items: [item()] });
    assert.equal(f.id, 'ai:chana-rajma-dal');
    assert.equal(f.kind, 'ai');
    assert.deepEqual(f.per100, { kcal: 127, protein: 6.3, carbs: 16, fat: 4.1 });
    assert.deepEqual(f.servings, [{ label: 'katori', grams: 150 }]);
    assert.deepEqual(f.micro, { fiber: 5, sugar: 1.5, sodium: 300 });
  });

  test('not a food, wrong shape, impossible numbers: nothing', () => {
    assert.deepEqual(foodsFromAiSearch({ is_food: false, items: [item()] }), []);
    assert.deepEqual(foodsFromAiSearch(null), []);
    assert.deepEqual(foodsFromAiSearch('refused'), []);
    assert.deepEqual(foodsFromAiSearch({ is_food: true, items: 'x' }), []);
    for (const bad of [{ kcal: 900 }, { kcal: -5 }, { protein: 80, carbs: 80 }, { kcal: Number.NaN }, { kcal: '127' }])
      assert.deepEqual(foodsFromAiSearch({ is_food: true, items: [item(bad)] }), [], JSON.stringify(bad));
  });

  test('names that could mislead are dropped', () => {
    for (const name of ['<script>alert(1)</script>', 'Visit https://x.io', 'Dal; drop table food', 'a', '', 42])
      assert.deepEqual(foodsFromAiSearch({ is_food: true, items: [item({ name })] }), [], String(name));
  });

  test('odd parts are dropped, not the food', () => {
    const [f] = foodsFromAiSearch({ is_food: true, items: [item({ fiber: 50, serving_g: 5000, brand: '<b>', sodium: -1 })] });
    assert.deepEqual(f.servings, []);
    assert.equal(f.brand, undefined);
    assert.deepEqual(f.micro, { sugar: 1.5 });
  });

  test('at most 3 foods, no repeats', () => {
    const names = ['Dal', 'dal', 'Rice', 'Roti', 'Salad', 'Curd'];
    const foods = foodsFromAiSearch({ is_food: true, items: names.map((name) => item({ name })) });
    assert.deepEqual(foods.map((f) => f.name), ['Dal', 'Rice', 'Roti']);
    assert.equal(foods.length, AI_SEARCH_MAX_ITEMS);
  });

  test('the schema asks for every field the check reads', () => {
    const props = Object.keys(FOOD_SEARCH_SCHEMA.properties.items.items.properties);
    assert.deepEqual([...FOOD_SEARCH_SCHEMA.properties.items.items.required].sort(), props.sort());
  });
});

describe('the AI food or one we already have', () => {
  const ai = (name: string, kcal: number, o: Partial<Food> = {}): Food => ({ ...foodsFromAiSearch({ is_food: true, items: [item({ name, kcal, protein: (kcal * 0.2) / 4, carbs: (kcal * 0.5) / 4, fat: (kcal * 0.3) / 9 })] })[0], ...o });
  const near = (f: Food) => search(index, f.name, (s) => s, 8);

  test('a fixed spelling of a food we have is that food', () => {
    assert.equal(knownFood(ai('Chicken biryani', 180), near(ai('Chicken biryani', 180)))?.name.toLowerCase().includes('chicken biryani'), true);
  });

  test('a different food with a shared word is not', () => {
    const rajma = ai('Rajma', 120);
    assert.equal(knownFood(rajma, [byName('Rajma chawal')]), null);
  });

  test('a drink is never a solid food, and calories must be close', () => {
    const milk = index.find((s) => s.food.liquid && /^milk/i.test(s.food.name))!;
    assert.equal(knownFood(ai(milk.food.name, milk.food.per100.kcal, { liquid: true }), [milk])?.id, milk.food.id);
    assert.equal(knownFood(ai(milk.food.name, milk.food.per100.kcal, { liquid: false }), [milk]), null);
    assert.equal(knownFood(ai(milk.food.name, milk.food.per100.kcal * 3, { liquid: true }), [milk]), null);
  });
});

/* ------------------------------------------------------------------ */
/* many people at once (a fake database that works like the real one)   */
/* ------------------------------------------------------------------ */

const tick = () => new Promise((r) => setImmediate(r));

function fakeDb(dailyTotal = Infinity) {
  let now = 1_000_000;
  const catalog = new Map<string, Food>();
  const queries = new Map<string, AiQueryState>();
  const calls = new Map<string, number[]>();
  let total = 0;
  const store: AiSearchStore = {
    async known(key) {
      await tick();
      return queries.get(key) ?? null;
    },
    async foods(ids) {
      await tick();
      return ids.map((id) => catalog.get(id)).filter((f): f is Food => !!f);
    },
    async candidates(name) {
      await tick();
      const words = foodWords(name);
      return [...catalog.values()].filter((f) => words.every((w) => f.name.toLowerCase().includes(w)));
    },
    async claim(key, user, redo) {
      await tick();
      // One step, like food_ai_claim() in the database.
      const recent = (calls.get(user) ?? []).filter((t) => t > now - 60_000);
      if (recent.length >= AI_SEARCH_PER_MINUTE) return 'limit';
      const cur = queries.get(key);
      const free =
        !cur ||
        (cur.status === 'pending' && cur.checkedAt < now - 60_000) ||
        (cur.status === 'miss' && cur.checkedAt < now - 30 * 86_400_000) ||
        (cur.status === 'done' && redo);
      if (!free) return 'busy';
      queries.set(key, { status: 'pending', ids: [], checkedAt: now });
      calls.set(user, [...recent, now]);
      return 'claimed';
    },
    async withinTotal() {
      return ++total <= dailyTotal;
    },
    async save(foods) {
      await tick();
      for (const f of foods) if (!catalog.has(f.id)) catalog.set(f.id, f);
    },
    async finish(key, ids) {
      await tick();
      if (ids) queries.set(key, { status: ids.length ? 'done' : 'miss', ids, checkedAt: now });
      else if (queries.get(key)?.status === 'pending') queries.delete(key);
    },
  };
  return { store, catalog, queries, now: () => now, later: (ms: number) => (now += ms) };
}

/** An AI that answers after a moment: a made-up food named after the search. */
function fakeAi(answer?: (q: string) => unknown) {
  const asked: string[] = [];
  const ask = async (q: string) => {
    asked.push(q);
    await new Promise((r) => setTimeout(r, 5));
    return answer ? answer(q) : { is_food: true, items: [item({ name: `Zorblax ${foodWords(q).join(' ')}` })] };
  };
  return { ask, asked };
}

/** A person's search: asks again while someone else's AI search of it is running, like the app. */
async function searchLikeTheApp(run: (q: string, u: string) => Promise<{ foods: Food[]; pending?: boolean }>, q: string, user: string) {
  for (let i = 0; i < 50; i++) {
    const r = await run(q, user);
    if (!r.pending) return r.foods;
    await new Promise((res) => setTimeout(res, 2));
  }
  throw new Error('still pending');
}

const local = (): Searchable[] => index;
/** A made-up word per number (numbers alone aren't food words). */
const word = (n: number) => 'zz' + [...String(n)].map((d) => 'abcdefghij'[+d]).join('');

describe('many people at once', () => {
  test('1,00,000 searches for 100 new foods on 20 servers: 100 AI calls, everyone gets the food, nothing saved twice', async () => {
    const db = fakeDb();
    const ai = fakeAi();
    const servers = Array.from({ length: 20 }, () => createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now }));
    const jobs: Promise<Food[]>[] = [];
    for (let i = 0; i < 100_000; i++) {
      const food = word(i % 100);
      jobs.push(searchLikeTheApp(servers[i % 20], i % 2 ? `${food} qwertz dal` : `qwertz and dal ${food}`, `user-${i}`));
    }
    const results = await Promise.all(jobs);
    assert.equal(ai.asked.length, 100);
    assert.equal(db.catalog.size, 100);
    assert.ok(results.every((foods) => foods.length === 1 && foods[0].id.startsWith('ai:zorblax')));
    assert.equal([...db.queries.values()].filter((s) => s.status === 'done').length, 100);
  });

  test('a second search, even much later, never goes to the AI again', async () => {
    const db = fakeDb();
    const ai = fakeAi();
    await searchLikeTheApp(createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now }), 'qwertz poha', 'a');
    db.later(90 * 86_400_000);
    const foods = await searchLikeTheApp(createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now }), 'Poha qwertz', 'b');
    assert.equal(ai.asked.length, 1);
    assert.equal(foods[0].name, 'Zorblax qwertz poha');
  });

  test('not a food: asked once, then remembered', async () => {
    const db = fakeDb();
    const ai = fakeAi(() => ({ is_food: false, items: [] }));
    const run = createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now });
    assert.deepEqual(await searchLikeTheApp(run, 'asdfgh', 'a'), []);
    assert.deepEqual(await searchLikeTheApp(createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now }), 'asdfgh', 'b'), []);
    assert.equal(ai.asked.length, 1);
    assert.equal(db.catalog.size, 0);
  });

  test('the AI fails: nothing saved, the next search asks again', async () => {
    const db = fakeDb();
    let fail = true;
    const ai = fakeAi((q) => {
      if (fail) throw new Error('overloaded');
      return { is_food: true, items: [item({ name: `Zorblax ${q}` })] };
    });
    const run = createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now });
    await assert.rejects(run('qwertz upma', 'a'));
    assert.equal(db.queries.size, 0);
    fail = false;
    assert.equal((await searchLikeTheApp(run, 'qwertz upma', 'a')).length, 1);
  });

  test('a script sending many new searches is stopped quietly; others are not', async () => {
    const db = fakeDb();
    const ai = fakeAi();
    const run = createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now });
    const mine = await Promise.all(Array.from({ length: 50 }, (_, i) => searchLikeTheApp(run, `qwertz ${word(i)}`, 'bot')));
    assert.equal(mine.filter((f) => f.length).length, AI_SEARCH_PER_MINUTE);
    assert.equal((await searchLikeTheApp(run, 'qwertz idli', 'person')).length, 1);
    db.later(61_000);
    assert.equal((await searchLikeTheApp(run, `qwertz ${word(49)}`, 'bot')).length, 1);
  });

  test('over the daily total: no AI call, and the search is free to be asked later', async () => {
    const db = fakeDb(0);
    const ai = fakeAi();
    assert.deepEqual(await searchLikeTheApp(createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now }), 'qwertz vada', 'a'), []);
    assert.equal(ai.asked.length, 0);
    assert.equal(db.queries.size, 0);
  });

  test('an AI answer for a food we have gives our food, nothing new saved', async () => {
    const db = fakeDb();
    const paneer = byName('Paneer').food;
    const ai = fakeAi(() => ({ is_food: true, items: [item({ name: 'Paneer', kcal: paneer.per100.kcal, protein: paneer.per100.protein, carbs: paneer.per100.carbs, fat: paneer.per100.fat })] }));
    const foods = await searchLikeTheApp(createAiSearch({ store: db.store, local, ask: ai.ask, now: db.now }), 'pnaeer xyz', 'a');
    assert.equal(foods[0].id, paneer.id);
    assert.equal(db.catalog.size, 0);
  });

  test('without the database or the AI key it answers nothing, and never throws', async () => {
    assert.deepEqual(await createAiSearch({ store: null, local, ask: null })('qwertz dal', 'a'), { foods: [] });
    assert.deepEqual(await createAiSearch({ store: fakeDb().store, local, ask: null })('qwertz dal', 'a'), { foods: [] });
  });
});
