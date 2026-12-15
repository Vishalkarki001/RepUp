'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GLASS_ML, waterIntake } from '@/lib/tools/water';
import { fmt, num } from '@/lib/tools/units';
import { SIGNUP_HREF } from './SiteChrome';
import { ACCENTS, Choice, Hint, NumField } from './ToolFields';

/**
 * The calculator on /water-intake-calculator: weight + exercise minutes + hot
 * weather → litres a day and 250 ml glasses (same glass as RepUp's water
 * tracker). A rule of thumb, not a medical rule. Nothing is sent anywhere.
 */
const accent = ACCENTS.sky;

const WEATHER = [
  { id: 'normal', label: 'Normal day' },
  { id: 'hot', label: 'Hot day' },
] as const;

/** Glasses drawn in the result (more than this would just be a wall of icons). */
const MAX_DRAWN = 24;

export function WaterIntakeTool() {
  const [weight, setWeight] = useState('');
  const [exercise, setExercise] = useState('');
  const [weather, setWeather] = useState<'normal' | 'hot'>('normal');
  const ex = exercise === '' ? 0 : num(exercise);
  const r = waterIntake(num(weight), ex, weather === 'hot');

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-[#e5e5e5] bg-white p-5 shadow-sm sm:p-8">
      <div className="grid grid-cols-2 gap-3">
        <NumField label="Your weight (kg)" value={weight} onChange={setWeight} placeholder="65" accent={accent} maxLen={5} />
        <NumField label="Exercise today (min)" value={exercise} onChange={setExercise} placeholder="0" accent={accent} whole maxLen={3} />
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="text-sm text-[#525252]">Weather</p>
        <Choice label="Weather" options={WEATHER} value={weather} onChange={setWeather} accent={accent} />
      </div>
      {ex > 300 && <p className="-mt-3 text-xs text-[#737373]">More than 5 hours of exercise is counted as 5 hours.</p>}

      {r ? (
        <div className="flex flex-col gap-4" aria-live="polite">
          <div className="rounded-2xl bg-[#082f49] p-5 text-white">
            <p className="text-sm text-white/70">Aim for about</p>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">
              {fmt(r.litres, 1)} L <span className="text-lg font-medium text-white/70">a day</span>
            </p>
            <p className="mt-1 text-sm text-white/70 tabular-nums">
              Anywhere from {fmt(r.low, 1)} to {fmt(r.high, 1)} L is fine · about {r.glasses} glasses of {GLASS_ML} ml
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5" aria-hidden>
              {Array.from({ length: Math.min(r.glasses, MAX_DRAWN) }, (_, i) => (
                <span key={i} className="h-6 w-4 rounded-b-md border-2 border-t-0 border-[#7dd3fc] bg-[linear-gradient(transparent_30%,#38bdf8_30%)]" />
              ))}
            </div>
          </div>
          <p className="-mt-1 text-xs text-[#737373]">
            From all drinks: water, tea, milk, chaas and soups all count. Drink when you’re thirsty; pale-yellow urine is a good sign.
            Kidney or heart condition? Follow your doctor’s advice instead.
          </p>
          <Link href={SIGNUP_HREF} className="rounded-xl bg-[#00c853] px-6 py-3.5 text-center text-base font-semibold text-[#04140a] hover:bg-[#00b84f]">
            Track it free in RepUp: tap + for each glass you drink
          </Link>
        </div>
      ) : weight.length >= 2 ? (
        <Hint>Type your weight in kg, between 25 and 250.</Hint>
      ) : (
        <Hint>Type your weight to see how much water you need.</Hint>
      )}
    </div>
  );
}
