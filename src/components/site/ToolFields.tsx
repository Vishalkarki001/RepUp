'use client';

import { useId, type ReactNode } from 'react';
import { cn } from 'cn';
import { cmToFtIn, heightFromInputs } from '@/lib/tools/units';

/**
 * Inputs shared by the free calculators (steps to km, BMI, walking calories,
 * water): number boxes, a choice row and a height box in cm or feet + inches.
 * Same look as the 1RM and protein calculators, with a colour per page.
 */

export interface Accent {
  /** Focus ring on inputs. */
  focus: string;
  /** Selected choice. */
  on: string;
}

/** Colours per page (full class strings so Tailwind sees them). */
export const ACCENTS = {
  teal: { focus: 'focus:border-[#0d9488] focus:ring-[#0d9488]/25', on: 'border-[#0d9488] bg-[#f0fdfa] text-[#115e59]' },
  blue: { focus: 'focus:border-[#2563eb] focus:ring-[#2563eb]/25', on: 'border-[#2563eb] bg-[#eff6ff] text-[#1e40af]' },
  orange: { focus: 'focus:border-[#ea580c] focus:ring-[#ea580c]/25', on: 'border-[#ea580c] bg-[#fff7ed] text-[#9a3412]' },
  sky: { focus: 'focus:border-[#0284c7] focus:ring-[#0284c7]/25', on: 'border-[#0284c7] bg-[#f0f9ff] text-[#075985]' },
} as const satisfies Record<string, Accent>;

const inputBase =
  'h-12 w-full min-w-0 rounded-xl border border-[#d4d4d4] bg-white px-3 text-center text-lg font-semibold tabular-nums text-[#0a0a0a] outline-none focus:ring-2';

/** Keep digits and dots only, and not too many of them. */
export const cleanNum = (v: string, maxLen = 7) => v.replace(/[^\d.]/g, '').slice(0, maxLen);

export function NumField({
  label,
  value,
  onChange,
  placeholder,
  accent,
  whole,
  maxLen,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  accent: Accent;
  /** Whole numbers only (numeric keypad). */
  whole?: boolean;
  maxLen?: number;
}) {
  return (
    <label className="flex min-w-0 flex-col justify-between gap-1.5 text-sm text-[#525252]">
      {label}
      <input
        className={cn(inputBase, accent.focus)}
        inputMode={whole ? 'numeric' : 'decimal'}
        autoComplete="off"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(whole ? e.target.value.replace(/\D/g, '').slice(0, maxLen ?? 6) : cleanNum(e.target.value, maxLen))}
      />
    </label>
  );
}

/** A row of buttons, one selected (radio group). */
export function Choice<T extends string>({
  label,
  options,
  value,
  onChange,
  accent,
  cols = 2,
  small,
}: {
  label: string;
  options: readonly { id: T; label: string; hint?: string }[];
  value: T;
  onChange: (v: T) => void;
  accent: Accent;
  cols?: 2 | 4;
  small?: boolean;
}) {
  return (
    <div
      className={cn('grid gap-2', cols === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2')}
      role="radiogroup"
      aria-label={label}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn(
            'rounded-xl border',
            small ? 'h-9 px-3 text-sm font-semibold' : o.hint ? 'px-3 py-3 text-left' : 'h-12 text-base font-semibold',
            value === o.id ? accent.on : 'border-[#d4d4d4] text-[#404040]',
          )}
        >
          {o.hint ? (
            <>
              <span className="block text-base font-semibold">{o.label}</span>
              <span className="block text-xs text-[#737373]">{o.hint}</span>
            </>
          ) : (
            o.label
          )}
        </button>
      ))}
    </div>
  );
}

export type HeightInput = { unit: 'cm' | 'ft'; cm: string; ft: string; inch: string };
export const EMPTY_HEIGHT: HeightInput = { unit: 'cm', cm: '', ft: '', inch: '' };

/** The typed height in cm, or null while it's missing or not a real height. */
export const heightCm = (h: HeightInput) => heightFromInputs(h.unit, h.cm, h.ft, h.inch);

const UNITS = [
  { id: 'cm', label: 'cm' },
  { id: 'ft', label: 'ft + in' },
] as const;

/** Height in cm or feet + inches; switching unit converts what's typed. */
export function HeightField({ value, onChange, accent }: { value: HeightInput; onChange: (h: HeightInput) => void; accent: Accent }) {
  const switchTo = (unit: 'cm' | 'ft') => {
    if (unit === value.unit) return;
    const cm = heightCm(value);
    if (cm === null) return onChange({ ...value, unit });
    if (unit === 'ft') {
      const { ft, inch } = cmToFtIn(cm);
      return onChange({ ...value, unit, ft: String(ft), inch: String(inch) });
    }
    return onChange({ ...value, unit, cm: String(Math.round(cm)) });
  };
  const id = useId();
  // Only complain once a whole number could have been typed.
  const bad = heightCm(value) === null && (value.unit === 'cm' ? value.cm.length >= 3 : value.ft !== '');

  return (
    <div role="group" aria-labelledby={id} className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-center justify-between gap-3">
        <p id={id} className="text-sm text-[#525252]">
          Your height
        </p>
        <div className="w-40 shrink-0">
          <Choice label="Height unit" options={UNITS} value={value.unit} onChange={switchTo} accent={accent} small />
        </div>
      </div>
      {value.unit === 'cm' ? (
        <input
          className={cn(inputBase, accent.focus)}
          inputMode="decimal"
          autoComplete="off"
          aria-label="Height in cm"
          value={value.cm}
          placeholder="165"
          onChange={(e) => onChange({ ...value, cm: cleanNum(e.target.value, 5) })}
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <label className="flex min-w-0 items-center gap-2 text-sm text-[#525252]">
            <input
              className={cn(inputBase, accent.focus)}
              inputMode="numeric"
              autoComplete="off"
              aria-label="Height, feet"
              value={value.ft}
              placeholder="5"
              onChange={(e) => onChange({ ...value, ft: e.target.value.replace(/\D/g, '').slice(0, 1) })}
            />
            ft
          </label>
          <label className="flex min-w-0 items-center gap-2 text-sm text-[#525252]">
            <input
              className={cn(inputBase, accent.focus)}
              inputMode="decimal"
              autoComplete="off"
              aria-label="Height, inches"
              value={value.inch}
              placeholder="5"
              onChange={(e) => onChange({ ...value, inch: cleanNum(e.target.value, 4) })}
            />
            in
          </label>
        </div>
      )}
      {bad && (
        <p className="text-xs text-[#b91c1c]" role="status">
          Type a height between 100 and 250 cm (about 3′3″ to 8′2″).
        </p>
      )}
    </div>
  );
}

/** Grey box shown until the inputs are complete. */
export function Hint({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl bg-[#f5f5f5] p-5 text-center text-[#525252]">{children}</p>;
}
