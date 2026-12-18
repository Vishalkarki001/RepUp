import { cleanMicro, makeSearchable, normalizeText, type Food, type Searchable, type Serving } from './core';
import type { FoodRow } from './foods';

/** Row of indb.json: [name, kcal, protein, carbs, fat, serving label, serving grams, other nutrients per 100 g]. */
export type IndbRow = [string, number, number, number, number, string, number, Record<string, number>?];

const STOP = new Set(['plain', 'cooked', 'with', 'and', 'ki', 'ka', 'ke']);
export const slug = (s: string) => normalizeText(s).replace(/ /g, '-').slice(0, 60);

export function servingsFrom(spec: string): Serving[] {
  return spec
    .split('|')
    .map((part) => {
      const i = part.lastIndexOf(':');
      return { label: part.slice(0, i).trim(), grams: Number(part.slice(i + 1)) };
    })
    .filter((s) => s.label && s.grams > 0);
}

/** Other nutrients for our own foods, by name (built by scripts/build-curated-micro.mjs). */
export type CuratedMicro = Record<string, { src: string; micro: Record<string, number> }>;

/** Row of extra.json: a foods.ts row plus other nutrients per 100 g. */
export type ExtraRow = [string, string, number, number, number, number, string, string, Record<string, number>?];

/** Exported for tests (they pass the JSON in themselves). */
export function buildIndex(foods: FoodRow[], indb: IndbRow[], curated: CuratedMicro = {}, extra: ExtraRow[] = []): Searchable[] {
  const out: Searchable[] = [];
  /** Word sets of our own names: a recipe-book food whose words all appear in one of ours is the same food. */
  const ours: Set<string>[] = [];
  const words = (s: string) => normalizeText(s).split(' ').filter((w) => w.length > 1 && !STOP.has(w));
  for (const [name, aliases, kcal, protein, carbs, fat, servings, flags = ''] of foods) {
    const food: Food = {
      id: `local:${slug(name)}`,
      name,
      kind: 'local',
      per100: { kcal, protein, carbs, fat },
      servings: servingsFrom(servings),
      approx: flags.includes('a'),
      oil: flags.includes('o'),
      liquid: flags.includes('l'),
      micro: cleanMicro(curated[name]?.micro),
    };
    ours.push(new Set(words(name)));
    out.push(makeSearchable(food, aliases));
  }
  for (const [name, kcal, protein, carbs, fat, unit, grams, micro] of indb) {
    const w = words(name);
    if (w.length && ours.some((set) => w.every((x) => set.has(x)))) continue; // our own entry wins
    const food: Food = {
      id: `indb:${slug(name)}`,
      name,
      kind: 'local',
      per100: { kcal, protein, carbs, fat },
      servings: unit && grams ? [{ label: unit, grams }] : [],
      approx: true,
      micro: cleanMicro(micro),
    };
    out.push(makeSearchable(food));
  }
  const ids = new Set(out.map((s) => s.food.id));
  for (const [name, aliases, kcal, protein, carbs, fat, servings, flags = '', micro] of extra) {
    const id = `extra:${slug(name)}`;
    if (ids.has(id)) continue;
    ids.add(id);
    const food: Food = {
      id,
      name,
      kind: 'local',
      per100: { kcal, protein, carbs, fat },
      servings: servingsFrom(servings),
      approx: flags.includes('a'),
      oil: flags.includes('o'),
      liquid: flags.includes('l'),
      micro: cleanMicro(micro),
    };
    out.push(makeSearchable(food, aliases));
  }
  return out;
}

