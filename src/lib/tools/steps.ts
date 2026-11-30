/**
 * Steps ↔ km from height, for /steps-to-km-calculator. Plain functions, no React.
 *
 * A common estimate of walking step length is about 0.415 × height for men and
 * 0.413 × height for women. The two are within half a percent of each other, so
 * the calculator uses the middle, 0.414, and asks only for height. It's an
 * estimate: real steps vary with pace, leg length, slopes and shoes.
 */

export const STEP_RATIO = { male: 0.415, female: 0.413, average: 0.414 } as const;

/** Biggest inputs the calculator accepts (a very long day of walking). */
export const MAX_STEPS = 200_000;
export const MAX_KM = 150;

/** Walking step length in metres for a height in cm, or null outside 100–250 cm. */
export function stepLengthM(heightCm: number, ratio: number = STEP_RATIO.average): number | null {
  if (!(heightCm >= 100 && heightCm <= 250) || !(ratio > 0)) return null;
  return (heightCm * ratio) / 100;
}

/** Steps → km. Null for no steps, too many, or a bad step length. */
export function stepsToKm(steps: number, stepM: number): number | null {
  if (!(steps > 0 && steps <= MAX_STEPS) || !(stepM > 0)) return null;
  return (steps * stepM) / 1000;
}

/** km → steps, rounded (to the nearest 10 from 1,000 steps up: it's an estimate). */
export function kmToSteps(km: number, stepM: number): number | null {
  if (!(km > 0 && km <= MAX_KM) || !(stepM > 0)) return null;
  const s = (km * 1000) / stepM;
  return s >= 1000 ? Math.round(s / 10) * 10 : Math.round(s);
}

/** Steps in one km for this step length, to the nearest 10. */
export function stepsPerKm(stepM: number): number {
  return Math.round(1000 / stepM / 10) * 10;
}

/** km to show: two decimals under 10 km, one above. */
export function roundKm(km: number): number {
  return km < 10 ? Math.round(km * 100) / 100 : Math.round(km * 10) / 10;
}

export const TABLE_STEPS = [1000, 5000, 8000, 10000, 15000] as const;
export const TABLE_HEIGHTS = [150, 160, 170, 180] as const;

/** Rows of the steps → km table: one km figure per height. */
export function stepsTable(steps: readonly number[] = TABLE_STEPS, heights: readonly number[] = TABLE_HEIGHTS) {
  return steps.map((s) => ({
    steps: s,
    km: heights.map((h) => roundKm(stepsToKm(s, stepLengthM(h)!)!)),
  }));
}
