'use client';

import { useState } from 'react';
import Link from 'next/link';
import { kmToSteps, roundKm, stepLengthM, stepsPerKm, stepsToKm } from '@/lib/tools/steps';
import { fmt, num } from '@/lib/tools/units';
import { SIGNUP_HREF } from './SiteChrome';
import { ACCENTS, Choice, EMPTY_HEIGHT, HeightField, heightCm, Hint, NumField } from './ToolFields';

/**
 * The calculator on /steps-to-km-calculator: height → step length, then steps
 * → km or km → steps. An estimate (about 0.414 × height). Nothing is sent anywhere.
 */
const accent = ACCENTS.teal;

const MODES = [
  { id: 'steps', label: 'Steps → km' },
  { id: 'km', label: 'km → steps' },
] as const;

export function StepsToKmTool() {
  const [mode, setMode] = useState<'steps' | 'km'>('steps');
  const [height, setHeight] = useState(EMPTY_HEIGHT);
  const [steps, setSteps] = useState('');
  const [km, setKm] = useState('');

  const h = heightCm(height);
  const stepM = h ? stepLengthM(h) : null;
  const n = mode === 'steps' ? num(steps) : num(km);
  const result = stepM ? (mode === 'steps' ? stepsToKm(n, stepM) : kmToSteps(n, stepM)) : null;
  const typed = mode === 'steps' ? steps !== '' : km !== '';

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-[#e5e5e5] bg-white p-5 shadow-sm sm:p-8">
      <Choice label="What to work out" options={MODES} value={mode} onChange={setMode} accent={accent} />
      <HeightField value={height} onChange={setHeight} accent={accent} />
      {mode === 'steps' ? (
        <NumField label="Steps walked" value={steps} onChange={setSteps} placeholder="10000" accent={accent} whole />
      ) : (
        <NumField label="Distance (km)" value={km} onChange={setKm} placeholder="5" accent={accent} maxLen={6} />
      )}

      {stepM && result !== null ? (
        <div className="flex flex-col gap-4" aria-live="polite">
          <div className="rounded-2xl bg-[#042f2e] p-5 text-white">
            <p className="text-sm text-white/70">{mode === 'steps' ? `${fmt(n)} steps is about` : `${fmt(n, 2)} km is about`}</p>
            <p className="text-4xl font-semibold tracking-tight tabular-nums">
              {mode === 'steps' ? fmt(roundKm(result), 2) : fmt(result)}{' '}
              <span className="text-lg font-medium text-white/70">{mode === 'steps' ? 'km' : 'steps'}</span>
            </p>
            <p className="mt-1 text-sm text-white/70 tabular-nums">
              Step length about {Math.round(stepM * 100)} cm · about {fmt(stepsPerKm(stepM))} steps in 1 km. Walking estimate.
            </p>
          </div>
          <Link href={SIGNUP_HREF} className="rounded-xl bg-[#00c853] px-6 py-3.5 text-center text-base font-semibold text-[#04140a] hover:bg-[#00b84f]">
            Track your walk free in RepUp: GPS km and steps
          </Link>
        </div>
      ) : stepM && typed ? (
        <Hint>{mode === 'steps' ? 'Type a number of steps, up to 200,000.' : 'Type a distance in km, up to 150.'}</Hint>
      ) : (
        <Hint>Type your height and {mode === 'steps' ? 'your steps' : 'the distance'} to see the answer.</Hint>
      )}
    </div>
  );
}
