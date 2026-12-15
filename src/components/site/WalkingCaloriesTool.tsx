'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from 'cn';
import { fmtMinutes, walkingCalories, walkingCaloriesExtra, walkMinutes, walkPace, WALK_PACES, type WalkPace } from '@/lib/tools/walking';
import { fmt, num } from '@/lib/tools/units';
import { SIGNUP_HREF } from './SiteChrome';
import { ACCENTS, Choice, Hint, NumField } from './ToolFields';

/**
 * The calculator on /calories-burned-walking-calculator: body weight + time (or
 * distance) + pace → estimated kcal (MET × kg × hours). Nothing is sent anywhere.
 */
const accent = ACCENTS.orange;

const MODES = [
  { id: 'time', label: 'By time' },
  { id: 'km', label: 'By distance' },
] as const;

export function WalkingCaloriesTool() {
  const [weight, setWeight] = useState('');
  const [mode, setMode] = useState<'time' | 'km'>('time');
  const [minutes, setMinutes] = useState('');
  const [km, setKm] = useState('');
  const [pace, setPace] = useState<WalkPace>('normal');

  const w = num(weight);
  const min = mode === 'time' ? num(minutes) : walkMinutes(num(km), pace);
  const kcal = min !== null ? walkingCalories(w, min, pace) : null;
  const extra = min !== null ? walkingCaloriesExtra(w, min, pace) : null;
  const p = walkPace(pace);
  const typedTime = mode === 'time' ? minutes !== '' : km !== '';

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-[#e5e5e5] bg-white p-5 shadow-sm sm:p-8">
      <NumField label="Your weight (kg)" value={weight} onChange={setWeight} placeholder="70" accent={accent} maxLen={5} />

      <div className="flex flex-col gap-3">
        <Choice label="Enter time or distance" options={MODES} value={mode} onChange={setMode} accent={accent} />
        {mode === 'time' ? (
          <NumField label="Time walked (minutes)" value={minutes} onChange={setMinutes} placeholder="30" accent={accent} whole maxLen={3} />
        ) : (
          <NumField label="Distance walked (km)" value={km} onChange={setKm} placeholder="3" accent={accent} maxLen={5} />
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="text-sm text-[#525252]">Your pace</p>
        <Choice label="Walking pace" options={WALK_PACES} value={pace} onChange={setPace} accent={accent} cols={4} />
      </div>

      {kcal !== null && min !== null ? (
        <div className="flex flex-col gap-4" aria-live="polite">
          <div className="rounded-2xl bg-[#431407] p-5 text-white">
            <p className="text-sm text-white/70">You burned about</p>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">
              ~{fmt(kcal)} <span className="text-lg font-medium text-white/70">kcal</span>
            </p>
            <p className="mt-1 text-sm text-white/70 tabular-nums">
              {mode === 'km' ? `${fmt(num(km), 2)} km takes about ${fmtMinutes(min)} at a ${p.label.toLowerCase()} pace. ` : ''}
              {fmtMinutes(min)} × {fmt(w, 1)} kg × MET {p.met}. An estimate.
            </p>
            {extra !== null && (
              <p className="mt-3 border-t border-white/15 pt-3 text-sm text-white/85">
                <b className="font-semibold text-white tabular-nums">~{fmt(extra)} kcal</b> of that is extra, on top of what your body burns
                sitting anyway. Use this one against your food, and it’s about what RepUp counts for a walk.
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#e5e5e5]">
            <p className="border-b border-[#f0f0f0] px-4 py-3 text-sm font-semibold">Same time ({fmtMinutes(min)}) at each pace</p>
            <ul className="grid grid-cols-2 divide-[#f0f0f0] text-sm sm:grid-cols-4 sm:divide-x">
              {WALK_PACES.map((x) => (
                <li key={x.id} className={cn('flex flex-col px-4 py-3', x.id === pace && 'bg-[#fff7ed] text-[#9a3412]')}>
                  <span className="text-xs text-[#737373]">{x.label}</span>
                  <span className="font-semibold tabular-nums">~{fmt(walkingCalories(w, min, x.id) ?? 0)} kcal</span>
                </li>
              ))}
            </ul>
          </div>

          <Link href={SIGNUP_HREF} className="rounded-xl bg-[#00c853] px-6 py-3.5 text-center text-base font-semibold text-[#04140a] hover:bg-[#00b84f]">
            Track your walks free in RepUp: km, steps and calories
          </Link>
        </div>
      ) : weight !== '' && typedTime && weight.length >= 2 ? (
        <Hint>Check the numbers: weight 25–300 kg, time up to 10 hours, distance up to 60 km.</Hint>
      ) : (
        <Hint>Type your weight and how long (or how far) you walked.</Hint>
      )}
    </div>
  );
}
