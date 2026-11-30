/**
 * Small unit helpers shared by the free calculators on the website (height in
 * cm or feet + inches, number formatting). Plain functions, no React.
 */

/** Heights the calculators accept, in cm (about 3′3″ to 8′2″). */
export const HEIGHT_CM = { min: 100, max: 250 } as const;

/** Feet + inches → cm. Null when it isn't a real height. */
export function ftInToCm(ft: number, inch: number): number | null {
  if (!Number.isFinite(ft) || !Number.isFinite(inch) || ft < 0 || inch < 0 || inch >= 12) return null;
  const cm = (ft * 12 + inch) * 2.54;
  return cm >= HEIGHT_CM.min && cm <= HEIGHT_CM.max ? cm : null;
}

/** cm → whole feet + inches (inches to one decimal, never 12). */
export function cmToFtIn(cm: number): { ft: number; inch: number } {
  const totalIn = Math.round((cm / 2.54) * 10) / 10;
  let ft = Math.floor(totalIn / 12);
  let inch = Math.round((totalIn - ft * 12) * 10) / 10;
  if (inch >= 12) {
    ft += 1;
    inch = 0;
  }
  return { ft, inch };
}

/** Text from an input → a number; empty text is NaN (so it fails every range check). */
export const num = (s: string) => (s.trim() === '' ? NaN : Number(s));

/**
 * Height typed in cm, or in feet + inches → cm, or null when it's missing or
 * outside 100–250 cm. Empty inches count as 0 (5 ft = 5′0″).
 */
export function heightFromInputs(unit: 'cm' | 'ft', cm: string, ft: string, inch: string): number | null {
  if (unit === 'cm') {
    const h = num(cm);
    return h >= HEIGHT_CM.min && h <= HEIGHT_CM.max ? h : null;
  }
  const f = num(ft);
  if (!Number.isInteger(f)) return null;
  return ftInToCm(f, inch.trim() === '' ? 0 : num(inch));
}

/** 12345.6 → "12,346"; with digits → up to that many decimals. Indian digit grouping. */
export function fmt(n: number, digits = 0): string {
  return n.toLocaleString('en-IN', { maximumFractionDigits: digits });
}
