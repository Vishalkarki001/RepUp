/**
 * Food from a photo (Add food → camera): the plain part, shared by the server
 * route, the app and the tests. No React, no server-only code.
 *
 *  - what the AI must report for a photo (FOOD_PHOTO_SCHEMA) and turning that
 *    into items we can trust (itemsFromAi): anything impossible is dropped;
 *  - which food in our lists an item is (pickMatch): a list food is used only
 *    when it's the same kind of food (calories per 100 g close to the AI's);
 *  - recognising a real JPG / PNG / WebP from its first bytes (imageType).
 *
 * The photo itself is never stored: the server reads it, asks the AI, and forgets it.
 */
import { believable, normalizeText, r1, type Food, type Serving } from './core';
import type { Macros } from '../types';

/** Photos a person can check per day (their own day), counted on the server. */
export const PHOTO_DAILY = 10;
/** …and everyone together per day (each photo costs money). */
export const PHOTO_DAILY_TOTAL = 500;
/** Largest photo the server accepts. The app sends ~100–300 KB (shrunk on the phone). */
export const PHOTO_MAX_BYTES = 1_500_000;
/** The app shrinks photos to this many pixels on the long side before sending. */
export const PHOTO_MAX_SIDE = 1024;
/** Most foods read from one photo. */
export const PHOTO_MAX_ITEMS = 8;

/** One food in the photo, as the AI reports it (per 100 g / 100 ml values). */
export interface AiPhotoItem {
  name: string;
  search: string;
  portion: string;
  grams: number;
  liquid: boolean;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  serving_label: string | null;
  serving_g: number | null;
}

/** What the AI reports for a photo. */
export interface AiPhotoReport {
  is_food: boolean;
  items: AiPhotoItem[];
}

const str = (description: string) => ({ type: 'string', description });
const num = (description: string) => ({ type: 'number', description });

/** JSON schema of AiPhotoReport (structured output: every field required, nothing extra). */
export const FOOD_PHOTO_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['is_food', 'items'],
  properties: {
    is_food: { type: 'boolean', description: 'true if the photo shows food or drink someone is about to have' },
    items: {
      type: 'array',
      description: 'Each separate food or drink in the photo (empty when is_food is false)',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['name', 'search', 'portion', 'grams', 'liquid', 'kcal', 'protein', 'carbs', 'fat', 'serving_label', 'serving_g'],
        properties: {
          name: str('Short common English name as people in India say it, e.g. "Rice (white, cooked)", "Dal tadka", "Roti", "Masala oats"'),
          search: str('1–3 plain words to find it in a food list, e.g. "rice", "dal tadka", "roti"'),
          portion: str('What you see in everyday words, e.g. "2 rotis", "1 katori", "1 plate", "1 glass"'),
          grams: num('Best estimate of the amount shown, in grams (ml for drinks)'),
          liquid: { type: 'boolean', description: 'true for drinks (amounts in ml)' },
          kcal: num('kcal per 100 g (or 100 ml) as served'),
          protein: num('Protein, g per 100 g'),
          carbs: num('Total carbohydrate, g per 100 g'),
          fat: num('Total fat, g per 100 g'),
          serving_label: { type: ['string', 'null'], description: 'One usual serving of this food, e.g. "katori", "roti", "glass", or null' },
          serving_g: { type: ['number', 'null'], description: 'Grams (ml) in that serving, or null' },
        },
      },
    },
  },
} as const;

/** One food read from a photo, checked: values per 100 g (100 ml). */
export interface PhotoItem {
  name: string;
  /** Words to look it up in the food lists. */
  search: string;
  /** "2 rotis", "1 katori"… (shown as a hint). */
  portion: string;
  grams: number;
  liquid: boolean;
  per100: Macros;
  serving?: Serving;
}

/** A food from a photo, ready to add: the food (from our lists when it's there) and how much. */
export interface PhotoFood {
  food: Food;
  grams: number;
  portion: string;
}

/** What /api/food/photo answers. */
export type PhotoAnswer = { items: PhotoFood[]; left: number } | { error: string; left?: number };

/** Letters (any script), digits, spaces and a little punctuation: what a food name needs, nothing that could mislead. */
const SAFE_TEXT = /^[\p{L}\p{M}\p{N} ()/,.&'’+%-]+$/u;

export function cleanText(v: unknown, max: number): string {
  if (typeof v !== 'string') return '';
  const t = v.replace(/\s+/g, ' ').trim().slice(0, max).trim();
  return SAFE_TEXT.test(t) ? t : '';
}

const finite = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);

/**
 * The AI's report → foods we can trust. Dropped: no name, an amount outside
 * 1–2000 g, numbers that don't add up (kcal must match protein, carbs and fat),
 * anything past the 8th, zero-calorie items (water). The same food twice is merged (amounts added).
 */
export function itemsFromAi(raw: unknown): PhotoItem[] {
  if (!raw || typeof raw !== 'object') return [];
  const report = raw as Partial<AiPhotoReport>;
  if (report.is_food !== true || !Array.isArray(report.items)) return [];
  const out: PhotoItem[] = [];
  for (const it of report.items.slice(0, 20) as Partial<AiPhotoItem>[]) {
    if (!it || typeof it !== 'object') continue;
    const name = cleanText(it.name, 80);
    if (name.length < 2) continue;
    const grams = finite(it.grams);
    if (grams === null || grams < 1 || grams > 2000) continue;
    const [kcal, protein, carbs, fat] = [it.kcal, it.protein, it.carbs, it.fat].map(finite);
    if (kcal === null || protein === null || carbs === null || fat === null) continue;
    const per100 = { kcal: Math.round(kcal), protein: r1(protein), carbs: r1(carbs), fat: r1(fat) };
    if (!believable(per100)) continue;
    // Nothing to log (plain water, black coffee, diet soda), and it would only match a different drink.
    if (per100.kcal < 5) continue;
    const servingLabel = cleanText(it.serving_label, 30);
    const servingG = finite(it.serving_g);
    const serving = servingLabel && servingG !== null && servingG >= 1 && servingG <= 2000 && !/^(g|ml|grams?)$/i.test(servingLabel) ? { label: servingLabel, grams: r1(servingG) } : undefined;
    const item: PhotoItem = {
      name,
      search: cleanText(it.search, 60) || name,
      portion: cleanText(it.portion, 40),
      grams: Math.round(grams),
      liquid: it.liquid === true,
      per100,
      ...(serving ? { serving } : {}),
    };
    const same = out.find((o) => normalizeText(o.name) === normalizeText(item.name));
    if (same) {
      same.grams = Math.min(2000, same.grams + item.grams);
      same.portion = '';
      continue;
    }
    out.push(item);
    if (out.length >= PHOTO_MAX_ITEMS) break;
  }
  return out;
}

/** Id of a food the AI estimated: one per name, so everyone gets the same entry ("ai:dal-tadka"). */
export function aiFoodId(name: string): string {
  return `ai:${normalizeText(name).replace(/ /g, '-').slice(0, 60)}`;
}

/** The AI's own estimate as a food (when it's in none of our lists). */
export function aiFood(item: PhotoItem): Food {
  return {
    id: aiFoodId(item.name),
    name: item.name,
    kind: 'ai',
    per100: item.per100,
    servings: item.serving ? [item.serving] : [],
    liquid: item.liquid,
  };
}

/** Same kind of food: calories per 100 g within 30% (or 40 kcal for light foods). */
export function kcalAgrees(a: number, b: number): boolean {
  return Math.abs(a - b) <= Math.max(40, 0.3 * Math.max(a, b));
}

/**
 * The first list food (candidates are best first) that is the same kind of food
 * as the item: drink for a drink, and close calories per 100 g. This keeps
 * "rice" from becoming rice flour, or cooked oats from becoming dry oats.
 */
export function pickMatch(item: Pick<PhotoItem, 'per100' | 'liquid'>, candidates: Food[]): Food | null {
  return candidates.find((c) => !!c.liquid === item.liquid && kcalAgrees(item.per100.kcal, c.per100.kcal)) ?? null;
}

/** The photo's real type from its first bytes (never trust the file name or what the browser says). */
export function imageType(b: Uint8Array): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return 'image/png';
  if (
    b.length >= 12 &&
    String.fromCharCode(b[0], b[1], b[2], b[3]) === 'RIFF' &&
    String.fromCharCode(b[8], b[9], b[10], b[11]) === 'WEBP'
  )
    return 'image/webp';
  return null;
}

/** Size to shrink a photo to (long side at most PHOTO_MAX_SIDE, never enlarged). */
export function shrinkSize(width: number, height: number, max = PHOTO_MAX_SIDE): { width: number; height: number } {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}
