import { cn } from 'cn';

/**
 * A drawn (not screenshot) phone showing a real RepUp screen with example
 * numbers. Pure HTML/CSS, so it is sharp at any size and costs no image bytes.
 * Colours are fixed (not the page theme) so it looks like the app on any page.
 */
type Screen = 'log' | 'week' | 'progress' | 'bodyweight' | 'run-live' | 'run-summary' | 'run-week' | 'food' | 'food-photo' | 'barcode' | 'leaderboard';

const C = {
  dark: {
    bg: 'bg-[#121212] text-[#ededed]',
    card: 'bg-[#1a1a1a] border-[#2e2e2e]',
    muted: 'text-[#a1a1a1]',
    line: 'border-[#2e2e2e]',
    chip: 'bg-[#262626]',
    input: 'bg-[#232323] border-[#363636]',
    good: 'bg-[#1ff27a]/15 text-[#4dff99]',
    /* "done" / saved: the app's --success (green on dark, deep green on light) */
    okText: 'text-[#1ff27a]',
    okBg: 'bg-[#1ff27a]',
    okOn: 'text-[#04140a]',
    okSoft: 'bg-[#1ff27a]/10',
    okHex: '#1ff27a',
    /* green text: bright on dark, deep green on white */
    brandText: 'text-[#4dff99]',
    fast: 'text-[#fbbf24]',
  },
  light: {
    bg: 'bg-[#fcfcfc] text-[#171717]',
    card: 'bg-white border-[#e5e5e5]',
    muted: 'text-[#737373]',
    line: 'border-[#ededed]',
    chip: 'bg-[#f2f2f2]',
    input: 'bg-white border-[#dedede]',
    good: 'bg-[#00c853]/15 text-[#047a3a]',
    okText: 'text-[#00873a]',
    okBg: 'bg-[#00873a]',
    okOn: 'text-white',
    okSoft: 'bg-[#00c853]/12',
    okHex: '#00873a',
    brandText: 'text-[#047a3a]',
    fast: 'text-[#b45309]',
  },
};

export function PhoneMock({
  screen = 'log',
  theme = 'dark',
  className,
}: {
  screen?: Screen;
  theme?: 'dark' | 'light';
  className?: string;
}) {
  const c = C[theme];
  const RUN_LABELS: Partial<Record<Screen, string>> = {
    'run-live': 'RepUp running screen: timer 24:35, 3.42 km, pace 7 minutes 11 seconds per km, pause, lock and finish buttons',
    'run-summary': 'RepUp run saved: 5.02 km in 36:10, route on a map and the time for every kilometre',
    'run-week': 'RepUp run tab: this week with run days marked, Start run button and weekly kilometres',
    food: 'RepUp food diary: 1,045 of 1,800 kcal eaten, protein, carbs and fat bars, breakfast poha and chai, lunch roti, dal and paneer',
    'food-photo':
      'RepUp food photo result: a plate of dosa, sambar and coconut chutney found as three foods with grams and calories, 362 kcal in total, and an Add all 3 to Breakfast button',
    barcode: 'RepUp barcode scanner: the camera box over a pack’s barcode, then the pack found with calories, protein, carbs and fat per serving',
    leaderboard:
      'RepUp weekly leaderboard: you are 4th with 75 points, Monday to Thursday counted, and the top of the week with first names, last initials and points',
  };
  const label =
    RUN_LABELS[screen] ??
    (screen === 'log'
      ? 'RepUp workout screen: Bench Press, last time 60 kg × 10 on every set, so today’s target is 62.5 kg'
      : screen === 'week'
        ? 'RepUp weekly plan: today’s workout and its exercises'
        : screen === 'bodyweight'
          ? 'RepUp body weight screen: a chart of body weight slowly going down over 8 weeks'
          : 'RepUp progress screen: a chart of Bench Press weight going up');
  return (
    <figure
      role="img"
      aria-label={label}
      className={cn(
        'relative mx-auto w-[280px] shrink-0 rounded-[2.6rem] border-[9px] border-[#0a0a0a] bg-[#0a0a0a] shadow-2xl shadow-black/40 select-none',
        className,
      )}
    >
      <div className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0a0a0a]" />
      <div
        className={cn('flex h-[560px] flex-col gap-3 overflow-hidden rounded-[2rem] px-3.5 pt-9 pb-4 text-left font-sans', c.bg)}
        aria-hidden
      >
        {screen === 'log' && <LogScreen c={c} />}
        {screen === 'week' && <WeekScreen c={c} />}
        {screen === 'progress' && <ProgressScreen c={c} />}
        {screen === 'bodyweight' && <BodyWeightScreen c={c} />}
        {screen === 'run-live' && <RunLiveScreen c={c} />}
        {screen === 'run-summary' && <RunSummaryScreen c={c} />}
        {screen === 'run-week' && <RunWeekScreen c={c} />}
        {screen === 'food' && <FoodScreen c={c} />}
        {screen === 'food-photo' && <FoodPhotoScreen c={c} />}
        {screen === 'barcode' && <BarcodeScreen c={c} />}
        {screen === 'leaderboard' && <LeaderboardScreen c={c} />}
      </div>
    </figure>
  );
}

type Tone = (typeof C)['dark'];

function Top({ c, eyebrow, title }: { c: Tone; eyebrow: string; title: string }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <p className={cn('text-[10px] font-medium', c.muted)}>{eyebrow}</p>
        <p className="text-lg font-semibold tracking-tight">{title}</p>
      </div>
      <span className={cn('mb-1 flex items-center gap-1 text-[10px] font-medium', c.okText)}>
        <span className={cn('size-1.5 rounded-full', c.okBg)} /> Saved
      </span>
    </div>
  );
}

function LogScreen({ c }: { c: Tone }) {
  const rows = [
    { n: 1, prev: '60×10', kg: '62.5', reps: '8', done: true },
    { n: 2, prev: '60×10', kg: '62.5', reps: '8', done: true },
    { n: 3, prev: '60×10', kg: '62.5', reps: '8', done: false },
  ];
  return (
    <>
      <Top c={c} eyebrow="Upper · Thursday" title="Workout" />
      <div className={cn('flex flex-col gap-2.5 rounded-2xl border p-3', c.card)}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[13px] font-semibold">Bench Press</p>
            <p className={cn('text-[10px]', c.muted)}>Barbell · 3 × 8–10</p>
          </div>
          <span className={cn('rounded-md px-2 py-1 text-[10px] font-medium', c.chip)}>Plates</span>
        </div>
        <div className="flex flex-col gap-1">
          <p className={cn('text-[10px]', c.muted)}>Last time · Mon 9 Nov</p>
          <div className="flex gap-1">
            {['60×10', '60×10', '60×10'].map((s, i) => (
              <span key={i} className={cn('rounded-md border px-1.5 py-0.5 text-[10px] font-medium tabular-nums', c.line)}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className={cn('flex items-center gap-2 rounded-lg px-2.5 py-2 text-[11px] font-medium', c.good)}>
          <span>⬆️</span>
          <span className="flex-1">You hit 10 reps on every set. Go up to 62.5 kg today!</span>
          <span className={cn('rounded-md border px-1.5 py-0.5 text-[10px]', c.line)}>Fill</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className={cn('grid grid-cols-[22px_1fr_46px_38px_26px] gap-1.5 px-0.5 text-[9px] font-medium uppercase', c.muted)}>
            <span className="text-center">Set</span>
            <span>Previous</span>
            <span className="text-center">kg</span>
            <span className="text-center">Reps</span>
            <span />
          </div>
          {rows.map((r) => (
            <div
              key={r.n}
              className={cn(
                'grid grid-cols-[22px_1fr_46px_38px_26px] items-center gap-1.5 rounded-lg px-0.5 py-0.5 text-[12px] tabular-nums',
                r.done && c.okSoft,
              )}
            >
              <span className="text-center font-semibold">{r.n}</span>
              <span className={cn('text-[11px]', c.muted)}>{r.prev}</span>
              <span className={cn('rounded-md border py-1 text-center font-semibold', c.input)}>{r.kg}</span>
              <span className={cn('rounded-md border py-1 text-center font-semibold', c.input)}>{r.reps}</span>
              <span
                className={cn(
                  'flex size-[26px] items-center justify-center rounded-md text-[13px] font-bold',
                  r.done ? cn(c.okBg, c.okOn) : cn('border', c.input),
                )}
              >
                {r.done ? '✓' : ''}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={cn('flex items-center justify-between rounded-2xl border px-3 py-2.5', c.card)}>
        <div>
          <p className="text-[12px] font-semibold">Barbell Row</p>
          <p className={cn('text-[10px]', c.muted)}>Last time 50×10, 50×10, 50×9</p>
        </div>
        <span className={cn('text-[11px] font-semibold tabular-nums', c.muted)}>3 × 10</span>
      </div>
      <div className="mt-auto rounded-xl bg-[#00c853] py-2.5 text-center text-[13px] font-semibold text-[#04140a]">Finish</div>
    </>
  );
}

function WeekScreen({ c }: { c: Tone }) {
  const days = [
    ['Mon', '9', 'done'],
    ['Tue', '10', 'done'],
    ['Wed', '11', ''],
    ['Thu', '12', 'today'],
    ['Fri', '13', 'plan'],
    ['Sat', '14', ''],
    ['Sun', '15', ''],
  ];
  const list = [
    ['Bench Press', '4 × 8'],
    ['Barbell Row', '4 × 8'],
    ['Shoulder Press', '3 × 10'],
    ['Lat Pulldown', '3 × 10'],
    ['Dumbbell Curl', '2 × 12'],
  ];
  return (
    <>
      <Top c={c} eyebrow="Thursday, 12 November" title="Workout" />
      <div className="grid grid-cols-7 gap-1">
        {days.map(([d, n, s]) => (
          <div
            key={d}
            className={cn(
              'flex flex-col items-center gap-0.5 rounded-lg border py-1.5',
              s === 'today' ? 'border-[#00c853] bg-[#00c853] text-[#04140a]' : c.card,
            )}
          >
            <span className={cn('text-[8px]', s === 'today' ? 'text-[#04140a]/70' : c.muted)}>{d}</span>
            <span className="text-[12px] font-semibold tabular-nums">{n}</span>
            <span
              className={cn(
                'size-1 rounded-full',
                // done = green, planned = grey (as in the app); on the green "today" tile the dot is dark
                s === 'done' ? c.okBg : s === 'plan' ? 'bg-[#a3a3a3]/70' : s === 'today' ? 'bg-[#04140a]' : 'bg-transparent',
              )}
            />
          </div>
        ))}
      </div>
      <div className={cn('flex flex-col rounded-2xl border', c.card)}>
        <div className="flex flex-col gap-1 p-3">
          <p className={cn('text-[10px] font-medium', c.brandText)}>Today</p>
          <p className="text-base font-semibold">Upper</p>
          <p className={cn('text-[10px]', c.muted)}>6 exercises · 18 sets</p>
          <div className="mt-1 flex flex-wrap gap-1">
            {['Chest', 'Back', 'Shoulders', 'Arms'].map((m) => (
              <span key={m} className={cn('rounded-full px-2 py-0.5 text-[9px]', c.chip)}>
                {m}
              </span>
            ))}
          </div>
        </div>
        {list.map(([n, s], i) => (
          <div key={n} className={cn('flex items-center gap-2 border-t px-3 py-2 text-[12px]', c.line)}>
            <span className={cn('flex size-5 items-center justify-center rounded-md bg-[#00c853]/15 text-[10px] font-semibold', c.brandText)}>
              {i + 1}
            </span>
            <span className="flex-1 font-medium">{n}</span>
            <span className="font-semibold tabular-nums">{s}</span>
          </div>
        ))}
        <div className="p-3 pt-1">
          <div className="rounded-xl bg-[#00c853] py-2.5 text-center text-[13px] font-semibold text-[#04140a]">▶ Start workout</div>
        </div>
      </div>
    </>
  );
}

function ProgressScreen({ c }: { c: Tone }) {
  const pts = [50, 52.5, 52.5, 55, 55, 57.5, 60, 60, 62.5];
  const W = 230;
  const H = 120;
  const x = (i: number) => 8 + (i * (W - 16)) / (pts.length - 1);
  const y = (v: number) => H - 10 - ((v - 48) / (64 - 48)) * (H - 20);
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return (
    <>
      <Top c={c} eyebrow="Last 8 weeks" title="Progress" />
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <div className="flex items-baseline justify-between">
          <p className="text-[13px] font-semibold">Bench Press</p>
          <p className={cn('text-[10px] font-semibold', c.okText)}>+12.5 kg</p>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
          <defs>
            <linearGradient id="pm-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#00c853" stopOpacity="0.35" />
              <stop offset="1" stopColor="#00c853" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="0" x2={W} y1={10 + i * 33} y2={10 + i * 33} stroke="currentColor" strokeOpacity="0.08" />
          ))}
          <path d={`${d} L${x(pts.length - 1)},${H} L${x(0)},${H} Z`} fill="url(#pm-fill)" />
          <path d={d} fill="none" stroke={c.okHex} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          {pts.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="2.6" fill={c.okHex} />
          ))}
        </svg>
        <div className="grid grid-cols-3 gap-1.5 text-center">
          {[
            ['Best', '62.5 kg'],
            ['Sessions', '9'],
            ['Top set', '62.5×8'],
          ].map(([k, v]) => (
            <div key={k} className={cn('rounded-lg py-1.5', c.chip)}>
              <p className={cn('text-[9px]', c.muted)}>{k}</p>
              <p className="text-[11px] font-semibold tabular-nums">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <p className="text-[12px] font-semibold">Sets this week</p>
        {[
          ['Chest', 10],
          ['Back', 12],
          ['Legs', 8],
          ['Shoulders', 6],
        ].map(([m, n]) => (
          <div key={m as string} className="flex items-center gap-2 text-[10px]">
            <span className={cn('w-14', c.muted)}>{m}</span>
            <span className={cn('h-2 flex-1 overflow-hidden rounded-full', c.chip)}>
              <span className="block h-full rounded-full bg-[#00c853]" style={{ width: `${((n as number) / 12) * 100}%` }} />
            </span>
            <span className="w-5 text-right font-semibold tabular-nums">{n}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function BodyWeightScreen({ c }: { c: Tone }) {
  const pts = [82.4, 82.1, 81.6, 81.7, 81.0, 80.6, 80.7, 80.1, 79.6];
  const W = 230;
  const H = 120;
  const x = (i: number) => 8 + (i * (W - 16)) / (pts.length - 1);
  const y = (v: number) => H - 10 - ((v - 79) / (83 - 79)) * (H - 20);
  const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const log = [
    ['Thu 12 Nov', '79.6 kg'],
    ['Mon 9 Nov', '80.1 kg'],
    ['Thu 5 Nov', '80.7 kg'],
  ];
  return (
    <>
      <Top c={c} eyebrow="Last 8 weeks" title="Progress" />
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <div className="flex items-baseline justify-between">
          <p className="text-[13px] font-semibold">Body weight</p>
          <p className={cn('text-[10px] font-semibold', c.okText)}>−2.8 kg</p>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="0" x2={W} y1={10 + i * 33} y2={10 + i * 33} stroke="currentColor" strokeOpacity="0.08" />
          ))}
          <path d={d} fill="none" stroke={c.okHex} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          {pts.map((v, i) => (
            <circle key={i} cx={x(i)} cy={y(v)} r="2.6" fill={c.okHex} />
          ))}
        </svg>
      </div>
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold">Log body weight</p>
          <span className="rounded-md bg-[#00c853] px-2 py-1 text-[10px] font-semibold text-[#04140a]">Save</span>
        </div>
        <div className={cn('rounded-md border px-2 py-1.5 text-[12px] font-semibold tabular-nums', c.input)}>79.6 kg</div>
        {log.map(([d2, v]) => (
          <div key={d2} className={cn('flex justify-between border-t pt-1.5 text-[11px]', c.line)}>
            <span className={c.muted}>{d2}</span>
            <span className="font-semibold tabular-nums">{v}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------- running mode ---------------- */

function Tile({ c, value, unit, label }: { c: Tone; value: string; unit?: string; label: string }) {
  return (
    <div className={cn('rounded-xl border px-2.5 py-2', c.card)}>
      <p className="text-[17px] font-semibold tracking-tight tabular-nums">
        {value}
        {unit && <span className={cn('ml-0.5 text-[10px] font-medium', c.muted)}>{unit}</span>}
      </p>
      <p className={cn('text-[9px]', c.muted)}>{label}</p>
    </div>
  );
}

function RunLiveScreen({ c }: { c: Tone }) {
  return (
    <>
      <div className="flex items-center gap-1.5">
        <p className="text-lg font-semibold tracking-tight">Run</p>
        <span className={cn('flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-medium', c.good)}>
          <span className={cn('size-1 rounded-full', c.okBg)} /> Tracking
        </span>
        <span className={cn('ml-auto text-[10px]', c.muted)}>⛅ 29°C</span>
      </div>
      <div className="flex flex-col items-center py-2">
        <span className="text-5xl font-semibold tracking-tight tabular-nums">24:35</span>
        <span className={cn('text-[9px]', c.muted)}>moving time</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <Tile c={c} value="3.42" unit="km" label="distance" />
        <Tile c={c} value={`7'11"`} unit="/km" label="avg pace" />
        <Tile c={c} value="~4,380" label="steps (estimate)" />
        <Tile c={c} value="~268" unit="kcal" label="calories (estimate)" />
      </div>
      <p className={cn('text-center text-[9px]', c.muted)}>Keep the screen on and RepUp open.</p>
      <div className="mt-auto flex flex-col gap-1.5">
        <div className="grid grid-cols-[1fr_auto] gap-1.5">
          <span className={cn('rounded-xl py-2.5 text-center text-[12px] font-semibold', c.chip)}>❚❚ Pause</span>
          <span className={cn('rounded-xl border px-3 py-2.5 text-[12px]', c.card)}>🔒</span>
        </div>
        <span className="rounded-xl bg-[#ef4444]/20 py-2.5 text-center text-[12px] font-semibold text-[#f87171]">■ Finish</span>
      </div>
    </>
  );
}

function RunSummaryScreen({ c }: { c: Tone }) {
  const route = 'M18,92 C30,70 44,78 58,60 S86,40 98,52 S126,78 140,58 S168,22 186,30 S214,54 226,40';
  return (
    <>
      <div>
        <p className="text-[15px] font-semibold">🎉 Run saved</p>
        <p className={cn('text-[10px]', c.muted)}>Friday, 13 November · 6:10 am</p>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <Tile c={c} value="5.02" unit="km" label="distance" />
        <Tile c={c} value="36:10" label="moving time" />
        <Tile c={c} value={`7'12"`} unit="/km" label="avg pace" />
        <Tile c={c} value="~392" unit="kcal" label="estimate" />
      </div>
      <div className={cn('relative h-[110px] overflow-hidden rounded-xl border', c.card)} aria-hidden>
        <svg viewBox="0 0 244 110" className="absolute inset-0 size-full">
          {[18, 46, 74, 102].map((y) => (
            <line key={y} x1="0" x2="244" y1={y} y2={y + 6} stroke="currentColor" strokeOpacity="0.08" strokeWidth="5" />
          ))}
          {[40, 110, 180].map((x) => (
            <line key={x} x1={x} x2={x - 14} y1="0" y2="110" stroke="currentColor" strokeOpacity="0.08" strokeWidth="5" />
          ))}
          <path d={route} fill="none" stroke="#00c853" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="18" cy="92" r="4.5" fill="#fff" stroke="#047a3a" strokeWidth="2" />
          <circle cx="226" cy="40" r="4.5" fill="#ef4444" stroke="#fff" strokeWidth="1.5" />
        </svg>
      </div>
      <div className={cn('flex flex-col rounded-xl border', c.card)}>
        {[
          ['Km 1', `7'05"`],
          ['Km 2', `7'10"`],
          ['Km 3', `6'58"`],
          ['Km 4', `7'18"`],
        ].map(([k, v], i) => (
          <div key={k} className={cn('flex justify-between px-2.5 py-1.5 text-[10px] tabular-nums', i && cn('border-t', c.line))}>
            <span className={c.muted}>{k}</span>
            <span className={cn('font-semibold', i === 2 && c.fast)}>{v}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function RunWeekScreen({ c }: { c: Tone }) {
  const days = [
    ['Mon', '9', true],
    ['Tue', '10', false],
    ['Wed', '11', true],
    ['Thu', '12', false],
    ['Fri', '13', true],
    ['Sat', '14', false],
    ['Sun', '15', false],
  ] as const;
  return (
    <>
      <Top c={c} eyebrow="Friday, 13 November" title="Run" />
      <div className="grid grid-cols-7 gap-1">
        {days.map(([d, n, ran]) => (
          <div
            key={d}
            className={cn('flex flex-col items-center gap-0.5 rounded-lg border py-1.5', d === 'Fri' ? 'border-[#00c853] bg-[#00c853] text-[#04140a]' : c.card)}
          >
            <span className={cn('text-[8px]', d === 'Fri' ? 'text-[#04140a]/70' : c.muted)}>{d}</span>
            <span className="text-[12px] font-semibold tabular-nums">{n}</span>
            <span className={cn('size-1 rounded-full', ran ? (d === 'Fri' ? 'bg-[#04140a]' : c.okBg) : 'bg-transparent')} />
          </div>
        ))}
      </div>
      <div className={cn('flex flex-col gap-2.5 rounded-2xl border p-3', c.card)}>
        <div className={cn('grid grid-cols-2 rounded-lg border text-center text-[11px]', c.line)}>
          <span className={cn('rounded-l-lg bg-[#00c853]/15 py-1.5 font-medium', c.brandText)}>🏃 Run</span>
          <span className={cn('py-1.5', c.muted)}>🚶 Walk</span>
        </div>
        <span className="rounded-xl bg-[#00c853] py-3 text-center text-[13px] font-semibold text-[#04140a]">▶ Start run</span>
        <p className={cn('text-center text-[9px]', c.muted)}>Keep the screen on and RepUp open while you run.</p>
      </div>
      <p className={cn('text-[10px] font-medium uppercase', c.muted)}>This week</p>
      <div className="grid grid-cols-3 gap-1.5">
        <Tile c={c} value="15.4" label="km" />
        <Tile c={c} value="3" label="runs" />
        <Tile c={c} value="1:49:20" label="time" />
      </div>
    </>
  );
}

function FoodScreen({ c }: { c: Tone }) {
  const macros: [string, number, number][] = [
    ['Protein', 43, 110],
    ['Carbs', 126, 225],
    ['Fat', 41, 60],
  ];
  const meals: [string, string, [string, string, string][]][] = [
    ['Breakfast', '381', [['Poha', '1 plate', '306'], ['Chai (milk + sugar)', '1 cup', '75']]],
    ['Lunch', '664', [['Roti', '2 roti', '211'], ['Dal tadka', '1 katori', '188'], ['Paneer', '100 g', '265']]],
  ];
  return (
    <>
      <Top c={c} eyebrow="Friday, 13 November" title="Food" />
      <div className="grid grid-cols-7 gap-1">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span
            key={i}
            className={cn('flex flex-col items-center rounded-md border py-1 text-[9px]', i === 4 ? 'border-[#00c853] bg-[#00c853] text-[#04140a]' : c.line)}
          >
            {d}
            <b className="text-[11px] tabular-nums">{9 + i}</b>
          </span>
        ))}
      </div>
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <div className="flex items-end justify-between">
          <p className="text-2xl font-semibold tabular-nums">
            1,045<span className={cn('text-xs font-normal', c.muted)}> / 1,800 kcal</span>
          </p>
          <p className="text-right text-[13px] font-semibold tabular-nums">
            755<span className={cn('block text-[9px] font-normal', c.muted)}>left</span>
          </p>
        </div>
        <span className={cn('h-1.5 overflow-hidden rounded-full', c.chip)}>
          <span className="block h-full w-[58%] rounded-full bg-[#00c853]" />
        </span>
        <div className="grid grid-cols-3 gap-2">
          {macros.map(([k, v, t]) => (
            <div key={k}>
              <p className={cn('text-[9px]', c.muted)}>{k}</p>
              <p className="text-[11px] font-semibold tabular-nums">
                {v}
                <span className={cn('font-normal', c.muted)}> / {t} g</span>
              </p>
              <span className={cn('mt-1 block h-1 overflow-hidden rounded-full', c.chip)}>
                <span className="block h-full rounded-full bg-[#00c853]" style={{ width: `${Math.min(100, (v / t) * 100)}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>
      {meals.map(([meal, total, items]) => (
        <div key={meal} className="flex flex-col gap-1">
          <p className={cn('flex justify-between text-[9px] font-medium uppercase', c.muted)}>
            {meal}
            <span className="tabular-nums">{total} kcal</span>
          </p>
          <div className={cn('flex flex-col rounded-xl border', c.card)}>
            {items.map(([n, amt, k], i) => (
              <div key={n} className={cn('flex items-center justify-between px-2.5 py-1.5', i > 0 && cn('border-t', c.line))}>
                <span>
                  <span className="block text-[11px] font-medium">{n}</span>
                  <span className={cn('block text-[9px]', c.muted)}>{amt}</span>
                </span>
                <span className="text-[11px] font-semibold tabular-nums">{k}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

/** Numbers from a real test photo of a dosa plate (see /blog/food-photo-calorie-counter-test). */
function FoodPhotoScreen({ c }: { c: Tone }) {
  const rows: [string, string, string, boolean][] = [
    ['Plain dosa', '120 g · 1 large dosa', '204', false],
    ['Coconut chutney', '50 g · 1 small bowl', '102', false],
    ['Sambar', '80 g · 1 small bowl', '56', false],
  ];
  return (
    <>
      <Top c={c} eyebrow="Add food · Breakfast" title="Photo" />
      <div className={cn('flex items-center gap-3 rounded-2xl border p-2.5', c.card)}>
        {/* a drawn plate: dosa, sambar bowl, chutney bowl */}
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#3b2a1c]">
          <span className="absolute inset-1.5 rounded-full bg-[#f4f1ea]" />
          <span className="absolute top-5 left-2 h-4 w-11 -rotate-12 rounded-full bg-[#d99a3d]" />
          <span className="absolute top-2.5 right-2.5 size-4 rounded-full border-2 border-[#c9c9c9] bg-[#c2551f]" />
          <span className="absolute right-3 bottom-2.5 size-3.5 rounded-full border-2 border-[#c9c9c9] bg-[#eef2e0]" />
        </div>
        <div className="min-w-0">
          <p className="text-[12px] font-semibold">3 foods found</p>
          <p className={cn('text-[9px]', c.muted)}>Check the amounts, then add.</p>
          <p className={cn('mt-1 text-[9px]', c.muted)}>9 of 10 photos left today</p>
        </div>
      </div>
      <div className={cn('flex flex-col rounded-xl border', c.card)}>
        {rows.map(([n, amt, k], i) => (
          <div key={n} className={cn('flex items-center justify-between gap-2 px-2.5 py-2', i > 0 && cn('border-t', c.line))}>
            <span className="min-w-0">
              <span className="block text-[11px] font-medium">{n}</span>
              <span className={cn('block text-[9px]', c.muted)}>{amt}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <span className={cn('flex size-5 items-center justify-center rounded-md border text-[11px]', c.line)}>−</span>
              <span className="w-7 text-right text-[11px] font-semibold tabular-nums">{k}</span>
              <span className={cn('flex size-5 items-center justify-center rounded-md border text-[11px]', c.line)}>+</span>
            </span>
          </div>
        ))}
      </div>
      <div className={cn('grid grid-cols-4 gap-1 rounded-xl border p-2.5 text-center', c.card)}>
        {[
          ['kcal', '362'],
          ['Protein', '8.5 g'],
          ['Carbs', '45 g'],
          ['Fat', '16 g'],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-[11px] font-semibold tabular-nums">{v}</p>
            <p className={cn('text-[8px]', c.muted)}>{k}</p>
          </div>
        ))}
      </div>
      <span className={cn('mt-auto rounded-xl py-2.5 text-center text-[12px] font-semibold', c.okBg, c.okOn)}>Add all 3 to Breakfast</span>
      <span className={cn('text-center text-[10px] font-medium', c.muted)}>Take another photo</span>
    </>
  );
}

function BarcodeScreen({ c }: { c: Tone }) {
  return (
    <>
      <Top c={c} eyebrow="Add food · Snacks" title="Scan a barcode" />
      <div className="relative h-40 overflow-hidden rounded-2xl bg-[#1f1d1a]">
        {/* a pack under the camera, with its barcode inside the box */}
        <span className="absolute inset-x-6 top-5 bottom-5 rotate-3 rounded-lg bg-[#c8742c]" />
        <span className="absolute top-1/2 left-1/2 flex h-12 w-28 -translate-x-1/2 -translate-y-1/2 items-end justify-center gap-[2px] rounded bg-white px-2 pb-1.5">
          {[3, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
            <span key={i} className="h-8 bg-black" style={{ width: w }} />
          ))}
        </span>
        <span className="absolute inset-x-8 top-1/2 h-px bg-[#ff4d4d] shadow-[0_0_8px_#ff4d4d]" />
        <span className="absolute top-8 left-6 size-4 rounded-tl-md border-t-2 border-l-2 border-white" />
        <span className="absolute top-8 right-6 size-4 rounded-tr-md border-t-2 border-r-2 border-white" />
        <span className="absolute bottom-8 left-6 size-4 rounded-bl-md border-b-2 border-l-2 border-white" />
        <span className="absolute right-6 bottom-8 size-4 rounded-br-md border-r-2 border-b-2 border-white" />
      </div>
      <p className={cn('text-center text-[9px]', c.muted)}>Put the barcode inside the box, about a hand’s length away.</p>
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[12px] font-semibold">Roasted chana (pack)</p>
            <p className={cn('text-[9px]', c.muted)}>Found by barcode · per 100 g on the label</p>
          </div>
          <span className={cn('rounded-full px-1.5 py-0.5 text-[8px] font-semibold', c.good)}>Pack</span>
        </div>
        <div className={cn('flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-[11px]', c.input)}>
          <span>1 serving</span>
          <span className={c.muted}>30 g</span>
        </div>
        <div className="grid grid-cols-4 gap-1 text-center">
          {[
            ['kcal', '111'],
            ['Protein', '6.2 g'],
            ['Carbs', '17 g'],
            ['Fat', '1.6 g'],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-[11px] font-semibold tabular-nums">{v}</p>
              <p className={cn('text-[8px]', c.muted)}>{k}</p>
            </div>
          ))}
        </div>
      </div>
      <span className={cn('mt-auto rounded-xl py-2.5 text-center text-[12px] font-semibold', c.okBg, c.okOn)}>Add to Snacks</span>
    </>
  );
}

function LeaderboardScreen({ c }: { c: Tone }) {
  const rows: [string, string, string, string, boolean][] = [
    ['🥇', 'Rahul S.', '6 workouts · 4 bests', '100', false], // 6 × 10 + 4 × 5 + 20
    ['🥈', 'Priya M.', '5 workouts · 4 bests', '90', false],
    ['🥉', 'Aman K.', '4 workouts · 3 bests', '75', false],
    ['4', 'You', '4 workouts · 1 best', '65', true],
    ['5', 'Neha S.', '3 workouts', '50', false],
  ];
  return (
    <>
      <Top c={c} eyebrow="This week · resets in 3d 5h" title="Leaderboard" />
      <div className={cn('flex flex-col gap-2 rounded-2xl border p-3', c.card)}>
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-semibold">#4 · You · 65 pts</p>
            <p className={cn('text-[10px]', c.muted)}>4 workouts × 10 · 1 best × 5 · +20</p>
          </div>
          <span className={cn('rounded-full bg-[#00c853]/15 px-2 py-0.5 text-[9px] font-medium', c.brandText)}>10 pts to move up</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span key={i} className="flex flex-col items-center gap-0.5">
              <span className={cn('text-[8px]', i === 4 ? c.brandText : c.muted)}>{d}</span>
              <span
                className={cn(
                  'grid size-5 place-items-center rounded-full text-[9px] font-bold',
                  i < 4 ? 'bg-[#00c853] text-[#04140a]' : i === 4 ? 'ring-2 ring-[#00c853]/60' : c.chip,
                )}
              >
                {i < 4 ? '✓' : ''}
              </span>
            </span>
          ))}
        </div>
      </div>
      <p className={cn('flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px]', c.chip)}>
        🏆 Last week’s winner: <b className="font-semibold">Priya M.</b>
      </p>
      <div className="flex flex-col gap-1">
        {rows.map(([rank, name, sub, pts, me]) => (
          <div key={name} className={cn('flex items-center gap-2 rounded-lg border px-2 py-1.5', me ? 'border-[#00c853]/60 bg-[#00c853]/10' : c.card)}>
            <span className={cn('w-4 text-center tabular-nums', rank.length > 1 ? 'text-[12px]' : cn('text-[10px] font-semibold', c.muted))}>{rank}</span>
            <span className={cn('grid size-6 shrink-0 place-items-center rounded-full bg-[#00c853]/20 text-[10px] font-semibold', c.brandText)}>{name[0]}</span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[11px] font-medium">{name}</span>
              <span className={cn('block truncate text-[9px]', c.muted)}>{sub}</span>
            </span>
            <span className="text-[11px] font-semibold tabular-nums">
              {pts} <span className={cn('text-[9px] font-normal', c.muted)}>pts</span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
