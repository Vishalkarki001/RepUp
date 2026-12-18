import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { normalizeText, searchFoods, type Food } from './core';
import { localBoost, localIndex } from './local';
import { aiFood, aiFoodId, pickMatch, type PhotoFood, type PhotoItem } from './photo';
import { COLS, foodFromRow, rowFromFood, type CatalogRow } from './server';

/**
 * Foods read from a photo → foods from our lists (their checked numbers), in this order:
 *  1. RepUp's own list (hand-checked + Indian recipe book);
 *  2. the shared list (USDA, packs, foods users added, earlier AI estimates);
 *  3. otherwise the AI's own estimate, saved to the shared list (source "ai")
 *     so the next person finds it straight away.
 * A list food is only used when it's the same kind of food (pickMatch).
 * Saved values come from the AI on the server, never from the app.
 */
export async function foodsForPhoto(items: PhotoItem[], db: SupabaseClient | null): Promise<PhotoFood[]> {
  const index = localIndex();
  const out: PhotoFood[] = [];
  const toSave: Food[] = [];
  await Promise.all(
    items.map(async (item, i) => {
      // By the full name: the short search words alone turn "Boiled egg" into "Egg biryani".
      const local = pickMatch(item, searchFoods(index, item.name, 5, localBoost));
      if (local) return void (out[i] = { food: local, grams: item.grams, portion: item.portion });
      const shared = db ? await fromSharedList(db, item) : null;
      if (shared) return void (out[i] = { food: shared, grams: item.grams, portion: item.portion });
      const food = aiFood(item);
      if (food.id.length > 3) toSave.push(food);
      out[i] = { food, grams: item.grams, portion: item.portion };
    }),
  );
  if (db && toSave.length) {
    // First estimate of a name wins (and an admin can fix it); a second photo doesn't overwrite it.
    const { error } = await db.from('food_catalog').upsert(
      toSave.map((f) => rowFromFood(f)),
      { onConflict: 'id', ignoreDuplicates: true },
    );
    if (error) console.error('food_catalog save (photo) failed:', error.message);
  }
  return out.filter(Boolean);
}

/** The same food in the shared list: an earlier AI estimate of this name, or a close match by name. */
async function fromSharedList(db: SupabaseClient, item: PhotoItem): Promise<Food | null> {
  const id = aiFoodId(item.name);
  const words = normalizeText(item.search)
    .split(' ')
    .filter((w) => w.length >= 2)
    .slice(0, 4);
  let byName = db.from('food_catalog').select(COLS).neq('source', 'ai').limit(10);
  for (const w of words) byName = byName.ilike('search', `%${w.replace(/[%_\\]/g, '')}%`);
  const [{ data: same }, { data: close }] = await Promise.all([
    db.from('food_catalog').select(COLS).eq('id', id).maybeSingle<CatalogRow>(),
    words.length ? byName : Promise.resolve({ data: [] as CatalogRow[] }),
  ]);
  // An earlier estimate (maybe fixed by an admin) keeps everyone on the same numbers.
  if (same) return foodFromRow(same);
  // Shortest names first: "Rice, white, cooked" before "Rice, white, cooked, with butter and salt".
  const candidates = ((close ?? []) as CatalogRow[]).map(foodFromRow).sort((a, b) => a.name.length - b.name.length);
  return pickMatch(item, candidates);
}
