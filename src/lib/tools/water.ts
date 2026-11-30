/**
 * Daily water, for /water-intake-calculator. Plain functions, no React.
 *
 * A simple, common rule of thumb (not a medical rule): about 30–35 ml per kg
 * of body weight a day from all drinks, plus about 0.5 litre for each hour of
 * exercise, plus about 0.5 litre more on a hot day. Thirst and pale-yellow
 * urine are better day-to-day guides. Glasses are 250 ml, the same as the
 * water tracker in RepUp's Food mode.
 */

export const GLASS_ML = 250;
export const ML_PER_KG = { low: 30, high: 35 } as const;
export const EXERCISE_ML_PER_HOUR = 500;
export const HOT_DAY_ML = 500;

/** Inputs the calculator accepts. */
export const WATER_LIMITS = { weightMin: 25, weightMax: 250, exerciseMaxMin: 300 } as const;

export interface WaterResult {
  /** Litres a day to aim for (one decimal). */
  litres: number;
  low: number;
  high: number;
  /** 250 ml glasses, rounded. */
  glasses: number;
}

const toL = (ml: number) => Math.round(ml / 100) / 10;

/**
 * Litres a day for this weight, minutes of exercise and weather. Null for a
 * missing or impossible weight. Exercise minutes: empty / negative count as 0,
 * more than 5 hours counts as 5 hours.
 */
export function waterIntake(weightKg: number, exerciseMin: number, hot: boolean): WaterResult | null {
  const L = WATER_LIMITS;
  if (!(weightKg >= L.weightMin && weightKg <= L.weightMax)) return null;
  const ex = Number.isFinite(exerciseMin) ? Math.min(Math.max(exerciseMin, 0), L.exerciseMaxMin) : 0;
  const extra = (ex / 60) * EXERCISE_ML_PER_HOUR + (hot ? HOT_DAY_ML : 0);
  const low = weightKg * ML_PER_KG.low + extra;
  const high = weightKg * ML_PER_KG.high + extra;
  const mid = (low + high) / 2;
  return { litres: toL(mid), low: toL(low), high: toL(high), glasses: Math.round(mid / GLASS_ML) };
}
