'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from 'cn';
import { platesPerSide } from '@/lib/plates';
import { fmt, num } from '@/lib/tools/units';
import { SIGNUP_HREF } from './SiteChrome';
import { Choice, Hint, NumField, type Accent } from './ToolFields';

/**
 * The plate calculator on /barbell-plate-calculator: total weight + bar → which
 * plates go on each side (biggest first), drawn as a bar end with plates. Same
 * plates, bars and maths (platesPerSide) as the Plates button in the workout
 * screen. Nothing is sent anywhere.
 */

/** RepUp green, like the 1RM calculator (ToolFields has no green accent). */
const accent: Accent = {
  focus: 'focus:border-[#00c853] focus:ring-[#00c853]/25',
  on: 'border-[#00c853] bg-[#ecfdf3] text-[#065f2e]',
};

type Unit = 'kg' | 'lb';

const PLATES: Record<Unit, number[]> = { kg: [25, 20, 15, 10, 5, 2.5, 1.25], lb: [45, 35, 25, 10, 5, 2.5] };
const BARS: Record<Unit, number[]> = { kg: [20, 15, 10], lb: [45, 35, 25] };
const UNITS = [
  { id: 'kg', label: 'kg' },
  { id: 'lb', label: 'lb' },
] as const;
const BAR_HINTS = ['Olympic bar', 'Women’s bar', 'Light bar'];
/** Heavier than any gym lift; stops a typo like 10000 drawing hundreds of plates. */
const MAX: Record<Unit, number> = { kg: 500, lb: 1100 };

/** Standard competition colours, matched by size in lb. Text colour picked to stay readable. */
const PLATE_LOOK: Record<Unit, Record<number, string>> = {
  kg: {
    25: 'bg-[#dc2626] text-white',
    20: 'bg-[#2563eb] text-white',
    15: 'bg-[#facc15] text-[#1c1917]',
    10: 'bg-[#22c55e] text-[#04140a]',
    5: 'bg-white text-[#0a0a0a] ring-1 ring-inset ring-[#a3a3a3]',
    2.5: 'bg-[#dc2626] text-white',
    1.25: 'bg-[#d4d4d4] text-[#0a0a0a]',
  },
  lb: {
    45: 'bg-[#2563eb] text-white',
    35: 'bg-[#facc15] text-[#1c1917]',
    25: 'bg-[#22c55e] text-[#04140a]',
    10: 'bg-white text-[#0a0a0a] ring-1 ring-inset ring-[#a3a3a3]',
    5: 'bg-[#dc2626] text-white',
    2.5: 'bg-[#d4d4d4] text-[#0a0a0a]',
  },
};

const w = (n: number) => fmt(n, 2);

export function PlateCalculatorTool() {
  const [unit, setUnit] = useState<Unit>('kg');
  const [bar, setBar] = useState(BARS.kg[0]);
  const [total, setTotal] = useState('');

  const switchUnit = (u: Unit) => {
    if (u === unit) return;
    setUnit(u);
    setBar(BARS[u][BARS[unit].indexOf(bar)] ?? BARS[u][0]);
  };

  const target = num(total);
  const valid = Number.isFinite(target) && target > 0;
  const tooHeavy = valid && target > MAX[unit];
  const tooLight = valid && target < bar;
  // Don't complain about "1" while 100 is still being typed.
  const sayTooLight = tooLight && total.length >= 2;
  const result = valid && !tooHeavy && !tooLight ? platesPerSide(target, bar, PLATES[unit]) : null;
  const exact = result ? Math.abs(result.loaded - target) < 1e-6 : false;
  const perSide = result ? result.plates.reduce((a, b) => a + b, 0) : 0;
  const biggest = PLATES[unit][0];

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-[#e5e5e5] bg-white p-5 shadow-sm sm:p-8">
      <Choice
        label="Unit"
        options={UNITS}
        value={unit}
        onChange={switchUnit}
        accent={accent}
      />
      <NumField
        label={`Total weight on the bar (${unit})`}
        value={total}
        onChange={setTotal}
        placeholder={unit === 'kg' ? '100' : '225'}
        accent={accent}
        maxLen={6}
      />
      <div className="flex flex-col gap-1.5">
        <p className="text-sm text-[#525252]">Bar weight</p>
        <div className="[&>div]:grid-cols-3">
          <Choice
            label="Bar weight"
            options={BARS[unit].map((b, i) => ({ id: String(b), label: `${b} ${unit}`, hint: BAR_HINTS[i] }))}
            value={String(bar)}
            onChange={(v) => setBar(Number(v))}
            accent={accent}
          />
        </div>
      </div>

      {result ? (
        <div className="flex flex-col gap-4" aria-live="polite">
          <div className="rounded-2xl bg-[#06120b] p-5 text-white">
            <p className="text-sm text-white/70">Each side of the bar</p>
            <p className="text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
              {result.plates.length ? result.plates.map(w).join(' + ') : 'No plates'}{' '}
              {result.plates.length > 0 && <span className="text-lg font-medium text-white/70">{unit}</span>}
            </p>
            <p className="mt-1 text-sm text-white/70 tabular-nums">
              {result.plates.length
                ? `${w(bar)} ${unit} bar + ${w(perSide)} ${unit} on each side = ${w(result.loaded)} ${unit}`
                : `Just the ${w(bar)} ${unit} bar.`}
            </p>
          </div>

          {!exact && (
            <p className="rounded-2xl bg-[#fff7ed] p-4 text-[15px] text-[#9a3412]">
              {w(target)} {unit} can’t be made exactly with these plates. The closest below it is{' '}
              <b className="font-semibold tabular-nums">
                {w(result.loaded)} {unit}
              </b>
              , shown here.
            </p>
          )}

          {result.plates.length > 0 && (
            <figure className="flex flex-col gap-2">
              <div
                className="flex h-36 items-center overflow-x-auto rounded-2xl border border-[#e5e5e5] bg-[#fafafa] px-3"
                role="img"
                aria-label={`One side of the bar: ${result.plates.map((p) => `${w(p)} ${unit}`).join(', ')}, then a collar`}
              >
                {/* Bar shaft, then the sleeve stop the plates sit against. */}
                <span className="h-3 w-8 shrink-0 bg-[#a3a3a3]" />
                <span className="h-9 w-2.5 shrink-0 rounded-sm bg-[#737373]" />
                {result.plates.map((p, i) => (
                  <span
                    key={i}
                    className={cn(
                      'ml-0.5 flex w-7 shrink-0 items-center justify-center rounded-sm text-[11px] font-semibold tabular-nums [writing-mode:vertical-rl]',
                      PLATE_LOOK[unit][p] ?? 'bg-[#525252] text-white',
                    )}
                    style={{ height: `${34 + (p / biggest) * 62}%` }}
                  >
                    {w(p)}
                  </span>
                ))}
                {/* Collar, then the end of the sleeve. */}
                <span className="ml-0.5 h-7 w-3 shrink-0 rounded-sm bg-[#404040]" />
                <span className="h-4 min-w-8 flex-1 rounded-r-sm bg-[#c4c4c4]" />
              </div>
              <figcaption className="text-xs text-[#737373]">
                One side, from the middle of the bar outwards: biggest plates inside, collar last. Load the other side the same.
              </figcaption>
            </figure>
          )}

          <Link href={SIGNUP_HREF} className="rounded-xl bg-[#00c853] px-6 py-3.5 text-center text-base font-semibold text-[#04140a] hover:bg-[#00b84f]">
            Log the set free in RepUp: same plate calculator inside
          </Link>
        </div>
      ) : sayTooLight ? (
        <Hint>
          That’s less than the bar. The empty bar alone weighs {w(bar)} {unit}.
        </Hint>
      ) : tooHeavy ? (
        <Hint>
          Type a weight up to {MAX[unit]} {unit}.
        </Hint>
      ) : (
        <Hint>Type the total weight you want to lift, bar included, to see the plates for each side.</Hint>
      )}
    </div>
  );
}
