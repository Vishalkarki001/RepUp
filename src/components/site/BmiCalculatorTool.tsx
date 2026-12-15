'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from 'cn';
import { bmi, BMI_LABELS, bmiCategory, healthyWeightRange, type BmiCategory } from '@/lib/tools/bmi';
import { fmt, num } from '@/lib/tools/units';
import { SIGNUP_HREF } from './SiteChrome';
import { ACCENTS, EMPTY_HEIGHT, HeightField, heightCm, Hint, NumField } from './ToolFields';

/**
 * The calculator on /bmi-calculator: height (cm or ft + in) and weight (kg) →
 * BMI, with the WHO category and the lower Asian / Indian cut-offs, plus the
 * healthy weight range for that height. Nothing is sent anywhere.
 */
const accent = ACCENTS.blue;

/** The scale bar runs from BMI 15 to 40 (WHO bands). */
const BAR = { min: 15, max: 40 };
const BANDS: { from: number; to: number; color: string }[] = [
  { from: 15, to: 18.5, color: 'bg-[#60a5fa]' },
  { from: 18.5, to: 25, color: 'bg-[#22c55e]' },
  { from: 25, to: 30, color: 'bg-[#f59e0b]' },
  { from: 30, to: 40, color: 'bg-[#ef4444]' },
];
const pct = (b: number) => ((Math.min(Math.max(b, BAR.min), BAR.max) - BAR.min) / (BAR.max - BAR.min)) * 100;

const TONE: Record<BmiCategory, string> = {
  under: 'text-[#1d4ed8]',
  healthy: 'text-[#15803d]',
  over: 'text-[#b45309]',
  obese: 'text-[#b91c1c]',
};

export function BmiCalculatorTool() {
  const [height, setHeight] = useState(EMPTY_HEIGHT);
  const [weight, setWeight] = useState('');
  const h = heightCm(height);
  const w = num(weight);
  const value = h ? bmi(w, h) : null;
  const who = value !== null ? bmiCategory(value, 'who') : null;
  const asian = value !== null ? bmiCategory(value, 'asian') : null;
  const rangeWho = h ? healthyWeightRange(h, 'who') : null;
  const rangeAsian = h ? healthyWeightRange(h, 'asian') : null;

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-[#e5e5e5] bg-white p-5 shadow-sm sm:p-8">
      <HeightField value={height} onChange={setHeight} accent={accent} />
      <NumField label="Your weight (kg)" value={weight} onChange={setWeight} placeholder="65" accent={accent} maxLen={5} />

      {value !== null && who && asian && rangeWho && rangeAsian ? (
        <div className="flex flex-col gap-4" aria-live="polite">
          <div className="rounded-2xl bg-[#172554] p-5 text-white">
            <p className="text-sm text-white/70">Your BMI</p>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">
              {value.toFixed(1)} <span className="text-lg font-medium text-white/80">{BMI_LABELS[who]}</span>
            </p>
            <div className="mt-4" aria-hidden>
              <div className="relative">
                <div className="flex h-2.5 overflow-hidden rounded-full">
                  {BANDS.map((b) => (
                    <span key={b.from} className={b.color} style={{ width: `${pct(b.to) - pct(b.from)}%` }} />
                  ))}
                </div>
                <span
                  className="absolute -top-1 h-4.5 w-1.5 -translate-x-1/2 rounded-full bg-white ring-2 ring-[#172554]"
                  style={{ left: `${pct(value)}%` }}
                />
              </div>
              <div className="relative mt-1.5 h-4 text-xs text-white/60 tabular-nums">
                {[18.5, 25, 30].map((t) => (
                  <span key={t} className="absolute -translate-x-1/2" style={{ left: `${pct(t)}%` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1 rounded-2xl border border-[#e5e5e5] p-4">
              <p className="text-sm text-[#525252]">WHO categories (worldwide)</p>
              <p className={cn('text-xl font-semibold', TONE[who])}>{BMI_LABELS[who]}</p>
              <p className="text-sm text-[#525252] tabular-nums">
                Healthy for your height: {fmt(rangeWho.low)}–{fmt(rangeWho.high)} kg
              </p>
            </div>
            <div className="flex flex-col gap-1 rounded-2xl border border-[#e5e5e5] p-4">
              <p className="text-sm text-[#525252]">Asian / Indian cut-offs</p>
              <p className={cn('text-xl font-semibold', TONE[asian])}>{BMI_LABELS[asian]}</p>
              <p className="text-sm text-[#525252] tabular-nums">
                Healthy for your height: {fmt(rangeAsian.low)}–{fmt(rangeAsian.high)} kg
              </p>
            </div>
          </div>
          <p className="-mt-1 text-xs text-[#737373]">
            For adults 18 and over. BMI doesn’t see muscle, so it can read high for people who lift weights. Not for pregnancy.
          </p>

          <Link href={SIGNUP_HREF} className="rounded-xl bg-[#00c853] px-6 py-3.5 text-center text-base font-semibold text-[#04140a] hover:bg-[#00b84f]">
            Track it free in RepUp: body weight chart and calories
          </Link>
        </div>
      ) : h && weight !== '' && weight.length >= 2 ? (
        <Hint>Type your weight in kg, between 20 and 350.</Hint>
      ) : (
        <Hint>Type your height and weight to see your BMI.</Hint>
      )}
    </div>
  );
}
