/**
 * Free website tools: steps ↔ km, BMI, calories burned walking, daily water,
 * and the height / number helpers they share.
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { bmi, bmiCategory, healthyWeightRange } from '../src/lib/tools/bmi';
import { kmToSteps, MAX_KM, MAX_STEPS, roundKm, stepLengthM, stepsPerKm, stepsTable, stepsToKm, STEP_RATIO } from '../src/lib/tools/steps';
import { cmToFtIn, fmt, ftInToCm, heightFromInputs, num } from '../src/lib/tools/units';
import { fmtMinutes, walkingCalories, walkingCaloriesExtra, walkMinutes, WALK_PACES } from '../src/lib/tools/walking';
import { GLASS_ML, waterIntake } from '../src/lib/tools/water';

describe('units', () => {
  test('feet and inches to cm', () => {
    assert.ok(Math.abs(ftInToCm(5, 7)! - 170.18) < 0.01);
    assert.ok(Math.abs(ftInToCm(6, 0)! - 182.88) < 0.01);
    assert.equal(ftInToCm(5, 12), null); // 12 inches is a foot
    assert.equal(ftInToCm(-1, 5), null);
    assert.equal(ftInToCm(2, 0), null); // too short to be a real adult height here
    assert.equal(ftInToCm(9, 0), null);
    assert.equal(ftInToCm(NaN, 0), null);
  });

  test('cm to feet and inches, and back', () => {
    assert.deepEqual(cmToFtIn(170.18), { ft: 5, inch: 7 });
    assert.deepEqual(cmToFtIn(182.88), { ft: 6, inch: 0 });
    const { ft, inch } = cmToFtIn(165);
    assert.ok(inch < 12);
    assert.ok(Math.abs(ftInToCm(ft, inch)! - 165) < 0.2);
  });

  test('height from what was typed', () => {
    assert.equal(heightFromInputs('cm', '170', '', ''), 170);
    assert.equal(heightFromInputs('cm', '', '', ''), null);
    assert.equal(heightFromInputs('cm', '0', '', ''), null);
    assert.equal(heightFromInputs('cm', '17', '', ''), null);
    assert.equal(heightFromInputs('cm', '1700', '', ''), null);
    assert.equal(heightFromInputs('cm', '1.7.0', '', ''), null);
    assert.ok(Math.abs(heightFromInputs('ft', '', '5', '7')! - 170.18) < 0.01);
    assert.ok(Math.abs(heightFromInputs('ft', '', '5', '')! - 152.4) < 0.01); // 5 ft = 5′0″
    assert.equal(heightFromInputs('ft', '', '', '7'), null);
    assert.equal(heightFromInputs('ft', '', '5.5', '0'), null); // feet are whole numbers
  });

  test('numbers: empty is NaN, Indian grouping', () => {
    assert.ok(Number.isNaN(num('')));
    assert.equal(num('70.5'), 70.5);
    assert.equal(fmt(10000), '10,000');
    assert.equal(fmt(7.456, 2), '7.46');
    assert.equal(fmt(150000), '1,50,000');
  });
});

describe('steps to km', () => {
  test('step length: about 0.414 × height', () => {
    assert.ok(Math.abs(stepLengthM(170)! - 0.7038) < 0.0001);
    assert.ok(Math.abs(stepLengthM(170, STEP_RATIO.male)! - 0.7055) < 0.0001);
    assert.equal(stepLengthM(0), null);
    assert.equal(stepLengthM(-170), null);
    assert.equal(stepLengthM(99), null);
    assert.equal(stepLengthM(400), null);
    assert.equal(stepLengthM(NaN), null);
  });

  test('10,000 steps at 170 cm is about 7 km', () => {
    const km = stepsToKm(10000, stepLengthM(170)!)!;
    assert.ok(km > 6.9 && km < 7.1, String(km));
    assert.equal(roundKm(km), 7.04);
  });

  test('1 km at 170 cm is about 1,420 steps; the two directions agree', () => {
    const s = stepLengthM(170)!;
    assert.equal(stepsPerKm(s), 1420);
    assert.equal(kmToSteps(1, s), 1420);
    const steps = kmToSteps(5, s)!;
    assert.ok(Math.abs(stepsToKm(steps, s)! - 5) < 0.01);
  });

  test('taller people take fewer steps per km', () => {
    assert.ok(stepsPerKm(stepLengthM(180)!) < stepsPerKm(stepLengthM(150)!));
  });

  test('small step counts are not rounded to 10', () => {
    assert.equal(kmToSteps(0.1, 0.7), 143);
  });

  test('nothing for empty, zero, negative or huge input', () => {
    const s = stepLengthM(170)!;
    for (const bad of [0, -100, NaN, MAX_STEPS + 1, Infinity]) assert.equal(stepsToKm(bad, s), null, String(bad));
    for (const bad of [0, -1, NaN, MAX_KM + 1, Infinity]) assert.equal(kmToSteps(bad, s), null, String(bad));
    assert.equal(stepsToKm(1000, 0), null);
    assert.equal(kmToSteps(1, -0.7), null);
    assert.equal(stepsToKm(MAX_STEPS, s)! > 0, true);
  });

  test('km rounding: 2 decimals under 10 km, 1 above', () => {
    assert.equal(roundKm(3.14159), 3.14);
    assert.equal(roundKm(12.345), 12.3);
  });

  test('table: one row per step count, more km for taller people', () => {
    const t = stepsTable();
    assert.deepEqual(t.map((r) => r.steps), [1000, 5000, 8000, 10000, 15000]);
    for (const r of t) {
      assert.equal(r.km.length, 4);
      for (let i = 1; i < r.km.length; i++) assert.ok(r.km[i] > r.km[i - 1]);
    }
  });
});

describe('BMI', () => {
  test('70 kg at 170 cm is 24.2, healthy by WHO, overweight by Asian cut-offs', () => {
    const b = bmi(70, 170)!;
    assert.equal(b, 24.2);
    assert.equal(bmiCategory(b, 'who'), 'healthy');
    assert.equal(bmiCategory(b, 'asian'), 'over');
  });

  test('category edges', () => {
    assert.equal(bmiCategory(18.4), 'under');
    assert.equal(bmiCategory(18.5), 'healthy');
    assert.equal(bmiCategory(24.9), 'healthy');
    assert.equal(bmiCategory(24.96), 'over'); // shown as 25.0
    assert.equal(bmiCategory(25), 'over');
    assert.equal(bmiCategory(29.9), 'over');
    assert.equal(bmiCategory(30), 'obese');
    assert.equal(bmiCategory(22.9, 'asian'), 'healthy');
    assert.equal(bmiCategory(23, 'asian'), 'over');
    assert.equal(bmiCategory(24.9, 'asian'), 'over');
    assert.equal(bmiCategory(25, 'asian'), 'obese');
    assert.equal(bmiCategory(17, 'asian'), 'under');
  });

  test('nothing for empty, zero, negative or impossible input', () => {
    for (const [w, h] of [
      [0, 170],
      [70, 0],
      [-70, 170],
      [70, -170],
      [NaN, 170],
      [70, NaN],
      [5, 170],
      [1000, 170],
      [70, 50],
      [70, 400],
    ]) {
      assert.equal(bmi(w, h), null, `${w} kg, ${h} cm`);
    }
  });

  test('healthy weight range for 170 cm', () => {
    assert.deepEqual(healthyWeightRange(170, 'who'), { low: 54, high: 71 });
    assert.deepEqual(healthyWeightRange(170, 'asian'), { low: 54, high: 66 });
    assert.equal(healthyWeightRange(0), null);
    assert.equal(healthyWeightRange(NaN), null);
  });

  test('every weight in the healthy range really is healthy', () => {
    for (const h of [150, 160, 170, 180, 190]) {
      for (const scale of ['who', 'asian'] as const) {
        const r = healthyWeightRange(h, scale)!;
        assert.ok(r.low <= r.high);
        for (let w = r.low; w <= r.high; w++) assert.equal(bmiCategory(bmi(w, h)!, scale), 'healthy', `${w} kg ${h} cm ${scale}`);
      }
    }
  });
});

describe('calories burned walking', () => {
  test('70 kg, 60 min normal walk: 3.5 MET × 70 × 1 h = 245 kcal', () => {
    assert.equal(walkingCalories(70, 60, 'normal'), 245);
  });

  test('extra over resting: (MET − 1); close to the app’s 0.5 kcal per kg per km', () => {
    assert.equal(walkingCaloriesExtra(70, 60, 'normal'), 175); // 2.5 × 70 × 1 h
    const app = 0.5 * 70 * 4.8; // the app's rule for the same 4.8 km walk = 168
    assert.ok(Math.abs(walkingCaloriesExtra(70, 60, 'normal')! - app) < 10);
    assert.equal(walkingCaloriesExtra(0, 60, 'normal'), null);
    for (const p of WALK_PACES) assert.ok(walkingCaloriesExtra(70, 30, p.id)! < walkingCalories(70, 30, p.id)!);
  });

  test('faster or uphill burns more; rounded to 5', () => {
    const k = WALK_PACES.map((p) => walkingCalories(70, 30, p.id)!);
    for (let i = 1; i < k.length; i++) assert.ok(k[i] > k[i - 1], String(k));
    for (const x of k) assert.equal(x % 5, 0);
  });

  test('distance to time at a typical speed', () => {
    assert.equal(walkMinutes(4.8, 'normal'), 60);
    assert.ok(Math.abs(walkMinutes(1, 'slow')! - 18.75) < 0.001);
    assert.equal(walkMinutes(0, 'normal'), null);
    assert.equal(walkMinutes(-2, 'normal'), null);
    assert.equal(walkMinutes(NaN, 'normal'), null);
    assert.equal(walkMinutes(1000, 'normal'), null);
  });

  test('nothing for empty, zero, negative or huge input', () => {
    for (const [w, m] of [
      [0, 30],
      [70, 0],
      [-70, 30],
      [70, -30],
      [NaN, 30],
      [70, NaN],
      [10, 30],
      [500, 30],
      [70, 100000],
    ]) {
      assert.equal(walkingCalories(w, m, 'normal'), null, `${w} kg ${m} min`);
    }
  });

  test('minutes as words', () => {
    assert.equal(fmtMinutes(40), '40 min');
    assert.equal(fmtMinutes(60), '1 h');
    assert.equal(fmtMinutes(95), '1 h 35 min');
    assert.equal(fmtMinutes(59.6), '1 h');
  });
});

describe('water intake', () => {
  test('70 kg, no exercise, normal day: about 2.3 L (2.1–2.5), 9 glasses', () => {
    assert.deepEqual(waterIntake(70, 0, false), { litres: 2.3, low: 2.1, high: 2.5, glasses: 9 });
  });

  test('an hour of exercise adds about 0.5 L, a hot day about 0.5 L more', () => {
    const base = waterIntake(70, 0, false)!;
    const ex = waterIntake(70, 60, false)!;
    const hot = waterIntake(70, 60, true)!;
    assert.equal(Math.round((ex.litres - base.litres) * 10) / 10, 0.5);
    assert.equal(Math.round((hot.litres - ex.litres) * 10) / 10, 0.5);
    assert.equal(hot.glasses, Math.round((hot.litres * 1000) / GLASS_ML));
  });

  test('exercise: empty or negative is 0, more than 5 hours counts as 5', () => {
    assert.deepEqual(waterIntake(70, NaN, false), waterIntake(70, 0, false));
    assert.deepEqual(waterIntake(70, -30, false), waterIntake(70, 0, false));
    assert.deepEqual(waterIntake(70, 10000, false), waterIntake(70, 300, false));
  });

  test('nothing for a missing or impossible weight', () => {
    for (const w of [0, -70, NaN, 10, 1000, Infinity]) assert.equal(waterIntake(w, 0, false), null, String(w));
  });
});
