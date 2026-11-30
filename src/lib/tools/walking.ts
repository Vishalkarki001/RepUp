/**
 * Calories burned walking, for /calories-burned-walking-calculator. Plain
 * functions, no React.
 *
 * kcal = MET × body weight (kg) × hours. The MET values are the usual
 * approximations from the Compendium of Physical Activities (walking on flat
 * ground about 2.8 slow, 3.5 normal, 4.3 brisk; a steady uphill walk about 6).
 * The speeds are typical for each pace and are only used to turn a distance
 * into time. The result includes the energy you'd burn anyway at rest.
 */

export type WalkPace = 'slow' | 'normal' | 'brisk' | 'uphill';

export const WALK_PACES: { id: WalkPace; label: string; hint: string; kmh: number; met: number }[] = [
  { id: 'slow', label: 'Slow', hint: 'about 3 km/h, a stroll', kmh: 3.2, met: 2.8 },
  { id: 'normal', label: 'Normal', hint: 'about 4–5 km/h', kmh: 4.8, met: 3.5 },
  { id: 'brisk', label: 'Brisk', hint: 'about 5.5–6 km/h, breathing faster', kmh: 5.6, met: 4.3 },
  { id: 'uphill', label: 'Uphill', hint: 'a steady climb or hills', kmh: 4, met: 6 },
];

export const walkPace = (id: WalkPace) => WALK_PACES.find((p) => p.id === id)!;

/** Inputs the calculator accepts. */
export const WALK_LIMITS = { weightMin: 25, weightMax: 300, minutesMax: 600, kmMax: 60 } as const;

/** Estimated kcal, rounded to 5. Null for a missing or impossible weight or time. */
export function walkingCalories(weightKg: number, minutes: number, pace: WalkPace): number | null {
  const L = WALK_LIMITS;
  if (!(weightKg >= L.weightMin && weightKg <= L.weightMax) || !(minutes > 0 && minutes <= L.minutesMax)) return null;
  const kcal = (walkPace(pace).met * weightKg * minutes) / 60;
  return Math.round(kcal / 5) * 5;
}

/**
 * Only the extra kcal walking adds on top of what you'd burn sitting anyway
 * ((MET − 1) × kg × hours), rounded to 5. This is the number to set against
 * food (a daily calorie target already counts the resting part), and it's
 * about what RepUp's app counts for a walk (≈ 0.5 kcal per kg per km).
 */
export function walkingCaloriesExtra(weightKg: number, minutes: number, pace: WalkPace): number | null {
  const total = walkingCalories(weightKg, minutes, pace);
  if (total === null) return null;
  return Math.round((((walkPace(pace).met - 1) * weightKg * minutes) / 60) / 5) * 5;
}

/** Minutes to walk `km` at this pace's typical speed. Null for no or silly distances. */
export function walkMinutes(km: number, pace: WalkPace): number | null {
  if (!(km > 0 && km <= WALK_LIMITS.kmMax)) return null;
  return (km / walkPace(pace).kmh) * 60;
}

/** 95 → "1 h 35 min", 40 → "40 min". */
export function fmtMinutes(min: number): string {
  const m = Math.round(min);
  const h = Math.floor(m / 60);
  const r = m % 60;
  return h ? (r ? `${h} h ${r} min` : `${h} h`) : `${m} min`;
}
