// Search no food list has → asked to the AI once → saved to the shared list for everyone.
import { search } from '../search';
import { believable, cleanMicro, foodWords, makeSearchable, r1, sameFood, type Food, type Searchable } from './core';
import { aiFoodId, cleanText, kcalAgrees } from './photo';

export const AI_SEARCH_MAX_ITEMS = 3;
// Only stops scripts: no daily limit per person.
export const AI_SEARCH_PER_MINUTE = 10;
export const AI_SEARCH_DAILY_TOTAL = 5000;
export const AI_MISS_DAYS = 30;
export const AI_PENDING_MS = 60_000;

const str = (description: string) => ({ type: 'string', description });
const num = (description: string) => ({ type: 'number', description });
const numOrNull = (description: string) => ({ type: ['number', 'null'], description });

export const FOOD_SEARCH_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['is_food', 'items'],
  properties: {
    is_food: { type: 'boolean', description: 'true if the search names a food or drink' },
    items: {
      type: 'array',
      description: 'The food (or up to 3 separate foods) searched for; empty when is_food is false',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'brand', 'liquid', 'kcal', 'protein', 'carbs', 'fat', 'fiber', 'sugar', 'sodium', 'serving_label', 'serving_g'],
        properties: {
          name: str('Short common English name as people in India say it, spelling fixed, e.g. "Chana rajma dal", "Aloo paratha"'),
          brand: { type: ['string', 'null'], description: 'Brand of a packaged product, else null' },
          liquid: { type: 'boolean', description: 'true for drinks (values per 100 ml)' },
          kcal: num('kcal per 100 g (or 100 ml) as usually eaten'),
          protein: num('Protein, g per 100 g'),
          carbs: num('Total carbohydrate, g per 100 g'),
          fat: num('Total fat, g per 100 g'),
          fiber: numOrNull('Fibre, g per 100 g, or null'),
          sugar: numOrNull('Total sugar, g per 100 g, or null'),
          sodium: numOrNull('Sodium, mg per 100 g, or null'),
          serving_label: { type: ['string', 'null'], description: 'One usual serving, e.g. "katori", "roti", "glass", "packet", or null' },
          serving_g: numOrNull('Grams (ml) in that serving, or null'),
        },
      },
    },
  },
} as const;

/** "Rajma and chana 2" → "chana rajma". */
export function searchKey(query: string): string {
  return [...new Set(foodWords(query))].sort().join(' ').slice(0, 80);
}

export const askable = (key: string) => key.replace(/ /g, '').length >= 3;

const finite = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

export function foodsFromAiSearch(raw: unknown): Food[] {
  if (!raw || typeof raw !== 'object') return [];
  const report = raw as { is_food?: unknown; items?: unknown };
  if (report.is_food !== true || !Array.isArray(report.items)) return [];
  const out: Food[] = [];
  for (const it of report.items.slice(0, 10) as Record<string, unknown>[]) {
    if (!it || typeof it !== 'object') continue;
    const name = cleanText(it.name, 80);
    if (name.length < 2) continue;
    const [kcal, protein, carbs, fat] = [it.kcal, it.protein, it.carbs, it.fat].map(finite);
    if (kcal === null || protein === null || carbs === null || fat === null) continue;
    const per100 = { kcal: Math.round(kcal), protein: r1(protein), carbs: r1(carbs), fat: r1(fat) };
    if (!believable(per100)) continue;
    const id = aiFoodId(name);
    if (id.length <= 3 || out.some((f) => f.id === id)) continue;
    const [fiber, sugar] = [finite(it.fiber), finite(it.sugar)].map((v) => (v !== null && v <= carbs ? v : null));
    const servingLabel = cleanText(it.serving_label, 30);
    const servingG = finite(it.serving_g);
    const serving = servingLabel && servingG !== null && servingG >= 1 && servingG <= 2000 && !/^(g|ml|grams?)$/i.test(servingLabel) ? [{ label: servingLabel, grams: r1(servingG) }] : [];
    const brand = cleanText(it.brand, 60);
    out.push({
      id,
      name,
      ...(brand ? { brand } : {}),
      kind: 'ai',
      per100,
      servings: serving,
      liquid: it.liquid === true,
      micro: cleanMicro({ fiber, sugar, sodium: finite(it.sodium) }),
    });
    if (out.length >= AI_SEARCH_MAX_ITEMS) break;
  }
  return out;
}

/** Same name both ways, drink for drink, close calories. */
export function knownFood(ai: Food, candidates: Searchable[]): Food | null {
  for (const c of candidates) {
    const nameOnly = makeSearchable({ ...c.food, brand: undefined }, c.aliasWords.join(' '));
    if (!!c.food.liquid !== !!ai.liquid || !kcalAgrees(ai.per100.kcal, c.food.per100.kcal)) continue;
    if (sameFood(ai.name, nameOnly, c.food.name)) return c.food;
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* the search itself                                                    */
/* ------------------------------------------------------------------ */

export type AiQueryState = { status: 'pending' | 'done' | 'miss'; ids: string[]; checkedAt: number };

/** The database side (Supabase on the server, a fake in the tests). */
export interface AiSearchStore {
  known(key: string): Promise<AiQueryState | null>;
  foods(ids: string[]): Promise<Food[]>;
  candidates(name: string): Promise<Food[]>;
  /** 'busy': someone else is asking now. `redo`: its saved foods are gone. */
  claim(key: string, user: string, redo: boolean): Promise<'claimed' | 'busy' | 'limit'>;
  withinTotal(): Promise<boolean>;
  save(foods: Food[]): Promise<void>;
  /** ids: [] = not a food; null = the AI failed, free the search. */
  finish(key: string, ids: string[] | null): Promise<void>;
}

export interface AiSearchDeps {
  store: AiSearchStore | null;
  local: () => Searchable[];
  ask: ((query: string) => Promise<unknown>) | null;
  now?: () => number;
}

export type AiSearchResult = { foods: Food[]; pending?: false } | { foods: []; pending: true };

const DONE_MEMO_MS = 10 * 60_000;

export function createAiSearch(deps: AiSearchDeps) {
  const now = deps.now ?? Date.now;
  const memo = new Map<string, { at: number; foods: Food[] }>();
  const inFlight = new Map<string, Promise<AiSearchResult>>();

  async function run(key: string, query: string, user: string): Promise<AiSearchResult> {
    const { store } = deps;
    const known = store ? await store.known(key) : null;
    if (known?.status === 'done') {
      const foods = await store!.foods(known.ids);
      if (foods.length) return { foods };
    }
    if (known?.status === 'miss' && now() - known.checkedAt < AI_MISS_DAYS * 86_400_000) return { foods: [] };
    if (known?.status === 'pending' && now() - known.checkedAt < AI_PENDING_MS) return { foods: [], pending: true };
    if (!deps.ask) return { foods: [] };

    if (store) {
      const claim = await store.claim(key, user, known?.status === 'done');
      if (claim === 'busy') return { foods: [], pending: true };
      if (claim === 'limit') return { foods: [] };
      if (!(await store.withinTotal())) {
        await store.finish(key, null);
        return { foods: [] };
      }
    }

    let raw: unknown;
    try {
      raw = await deps.ask(query);
    } catch (e) {
      await store?.finish(key, null);
      throw e;
    }
    const fromAi = raw === 'refused' ? [] : foodsFromAiSearch(raw);

    const local = deps.local();
    const picked: Food[] = [];
    const toSave: Food[] = [];
    for (const ai of fromAi) {
      const mine = knownFood(ai, search(local, ai.name, (s) => s, 8));
      const shared = mine ?? (store ? knownFood(ai, (await store.candidates(ai.name)).map((f) => makeSearchable(f))) : null);
      const food = mine ?? shared ?? ai;
      if (picked.some((f) => f.id === food.id)) continue;
      picked.push(food);
      if (food === ai) toSave.push(ai);
    }

    let foods = picked;
    if (store) {
      if (toSave.length) await store.save(toSave);
      // Same name saved a moment earlier by someone else: everyone gets the first numbers.
      const saved = new Map((await store.foods(toSave.map((f) => f.id))).map((f) => [f.id, f]));
      foods = picked.map((f) => saved.get(f.id) ?? f);
      await store.finish(key, foods.map((f) => f.id));
    }
    return { foods };
  }

  return async function aiSearch(query: string, user: string): Promise<AiSearchResult> {
    const key = searchKey(query);
    if (!askable(key)) return { foods: [] };
    const hit = memo.get(key);
    if (hit && now() - hit.at < DONE_MEMO_MS) return { foods: hit.foods };
    const running = inFlight.get(key);
    if (running) return running;
    const job = run(key, query, user).finally(() => inFlight.delete(key));
    inFlight.set(key, job);
    const result = await job;
    if (!result.pending && result.foods.length) {
      memo.set(key, { at: now(), foods: result.foods });
      if (memo.size > 1000) memo.delete(memo.keys().next().value!);
    }
    return result;
  };
}
