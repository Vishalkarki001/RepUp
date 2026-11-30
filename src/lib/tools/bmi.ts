/**
 * Body mass index (BMI) for adults, for /bmi-calculator. Plain functions, no React.
 *
 * BMI = weight (kg) ÷ height (m)². WHO adult categories: under 18.5
 * underweight, 18.5–24.9 healthy, 25–29.9 overweight, 30+ obese. Many Indian
 * guidelines (the 2009 consensus for Asian Indians) use lower cut-offs because
 * health risks start at a lower BMI: 23–24.9 overweight, 25+ obese.
 * The category uses the BMI rounded to one decimal, the same number shown.
 */

export type BmiScale = 'who' | 'asian';
export type BmiCategory = 'under' | 'healthy' | 'over' | 'obese';

export const UNDERWEIGHT_BELOW = 18.5;
export const BMI_CUTOFFS: Record<BmiScale, { over: number; obese: number }> = {
  who: { over: 25, obese: 30 },
  asian: { over: 23, obese: 25 },
};

export const BMI_LABELS: Record<BmiCategory, string> = {
  under: 'Underweight',
  healthy: 'Healthy weight',
  over: 'Overweight',
  obese: 'Obese',
};

/** Weights the calculator accepts, in kg. */
export const WEIGHT_KG = { min: 20, max: 350 } as const;

const round1 = (n: number) => Math.round(n * 10) / 10;

/** BMI to one decimal, or null for a missing or impossible height / weight. */
export function bmi(weightKg: number, heightCm: number): number | null {
  if (!(weightKg >= WEIGHT_KG.min && weightKg <= WEIGHT_KG.max) || !(heightCm >= 100 && heightCm <= 250)) return null;
  const m = heightCm / 100;
  return round1(weightKg / (m * m));
}

export function bmiCategory(value: number, scale: BmiScale = 'who'): BmiCategory {
  const b = round1(value);
  const c = BMI_CUTOFFS[scale];
  if (b < UNDERWEIGHT_BELOW) return 'under';
  if (b < c.over) return 'healthy';
  if (b < c.obese) return 'over';
  return 'obese';
}

/**
 * Whole kg that keep BMI in the healthy band for this height: from 18.5 up to
 * 24.9 (WHO) or 22.9 (Asian cut-offs). Null outside 100–250 cm.
 */
export function healthyWeightRange(heightCm: number, scale: BmiScale = 'who'): { low: number; high: number } | null {
  if (!(heightCm >= 100 && heightCm <= 250)) return null;
  const m2 = (heightCm / 100) ** 2;
  const top = round1(BMI_CUTOFFS[scale].over - 0.1);
  return { low: Math.ceil(UNDERWEIGHT_BELOW * m2), high: Math.floor(top * m2) };
}
