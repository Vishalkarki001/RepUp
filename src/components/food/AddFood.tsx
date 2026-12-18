'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Camera, Check, ChevronRight, Loader2, Minus, PenLine, Plus, ScanBarcode, Search, Tag, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from '@/components/ui/item';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import {
  believable,
  cleanMicro,
  foodFromLog,
  foodWords,
  microFor,
  NUTRIENTS,
  makeSearchable,
  nutrientsFor,
  r1,
  recentFoods,
  searchFoods,
  strongMatch,
  sumMacros,
  type Food,
  type OilLevel,
} from '@/lib/food/core';
import { actions, useAppState } from '@/lib/store';
import { MEAL_LABELS, MEALS, type FoodLog, type Meal } from '@/lib/types';
import { cn, uid } from '@/lib/utils';
import { Modal } from '../Modal';
import { NumberField } from '../NumberField';
import { barcodeVariants, fetchOffProduct, foodFromOff, validGtin, type BarcodeResult } from '@/lib/food/off';
import { shareFood } from '@/lib/food/share';
import { PHOTO_DAILY, type PhotoFood } from '@/lib/food/photo';
import { checkFoodPhoto, shrinkPhoto } from '@/lib/food/photo-client';
import { BarcodeScanner } from './BarcodeScanner';
import { amountLabel, fmtKcal, fmtNutrient, logMacros, SourceBadge, useLocalFoods } from './FoodParts';

type Step =
  | { kind: 'search' }
  | { kind: 'amount'; food: Food; amount?: number; unit?: string }
  | { kind: 'quick' }
  | { kind: 'label'; barcode?: string; name?: string; brand?: string; mistyped?: boolean }
  | { kind: 'scan' }
  | { kind: 'photo'; file: File; at: number };

/**
 * "Add to Lunch": search (RepUp's list instantly, then the shared list + USDA),
 * scan a barcode, or take a photo of the plate; pick how much, add. Stays open so you can add the next food.
 * With `edit`, opens straight on the amount of an already logged food.
 */
export function AddFood({ date, meal: startMeal, edit, onClose }: { date: string; meal: Meal; edit?: FoodLog; onClose: () => void }) {
  const { foodLogs } = useAppState();
  const [meal, setMeal] = useState<Meal>(edit?.meal ?? startMeal);
  // A quick add has no grams: it's edited as calories, not as an amount.
  const editQuick = !!edit && edit.source === 'quick' && edit.grams <= 0;
  const [step, setStep] = useState<Step>(
    editQuick ? { kind: 'quick' } : edit ? { kind: 'amount', food: foodFromLog(edit), amount: edit.amount, unit: edit.unit } : { kind: 'search' },
  );
  const [query, setQuery] = useState('');
  /** Last food added while the sheet is open (shown inline: a toast would cover the buttons). */
  const [added, setAdded] = useState<string | null>(null);
  const mealKcal = sumMacros(foodLogs.filter((l) => l.date === date && l.meal === meal).map(logMacros)).kcal;
  const back = () => setStep({ kind: 'search' });
  // A toast from the screen behind would sit on top of this sheet's buttons.
  useEffect(() => void toast.dismiss(), []);

  const title =
    step.kind === 'quick'
      ? editQuick
        ? 'Edit quick add'
        : 'Quick add calories'
      : step.kind === 'label'
        ? 'Add a food from its label'
        : step.kind === 'scan'
          ? 'Scan a barcode'
          : edit
            ? 'Edit food'
            : `Add to ${MEAL_LABELS[meal]}`;

  return (
    <Modal
      title={title}
      description={!edit && (step.kind === 'search' || step.kind === 'amount' || step.kind === 'photo') ? `${MEAL_LABELS[meal]} so far: ${fmtKcal(mealKcal)} kcal` : undefined}
      onClose={onClose}
      footer={
        step.kind === 'search' ? (
          <Button variant="outline" className="h-10 w-full" onClick={onClose}>
            Done
          </Button>
        ) : undefined
      }
    >
      {step.kind !== 'search' && !edit && (
        <Button variant="ghost" size="sm" className="-mt-1 -ml-2 w-fit text-muted-foreground" onClick={back}>
          <ArrowLeft /> Back to search
        </Button>
      )}

      {step.kind === 'search' && added && (
        <p className="-mb-1 flex items-center gap-1.5 rounded-lg bg-success-soft px-3 py-2 text-xs font-medium text-success" role="status">
          <Check className="size-3.5 shrink-0" /> <span className="truncate">Added: {added}</span>
        </p>
      )}

      {step.kind === 'search' && (
        <SearchStep
          query={query}
          setQuery={setQuery}
          onPick={(food, last) => setStep({ kind: 'amount', food, amount: last?.amount, unit: last?.unit })}
          onScan={() => setStep({ kind: 'scan' })}
          onPhoto={(file) => setStep({ kind: 'photo', file, at: Date.now() })}
          onQuick={() => setStep({ kind: 'quick' })}
          onLabel={() => setStep({ kind: 'label', name: query.trim() || undefined })}
        />
      )}

      {step.kind === 'amount' && (
        <AmountStep
          key={step.food.id}
          food={step.food}
          startAmount={step.amount}
          startUnit={step.unit}
          meal={meal}
          setMeal={setMeal}
          edit={edit}
          onSaved={(text) => {
            if (edit) return onClose();
            setAdded(text);
            setQuery('');
            back();
          }}
          onDeleted={onClose}
          date={date}
        />
      )}

      {step.kind === 'quick' && (
        <QuickAdd
          edit={editQuick ? edit : undefined}
          meal={meal}
          setMeal={setMeal}
          onDelete={() => {
            if (!edit) return;
            actions.deleteFoodLog(edit.id);
            toast('Food removed', { action: { label: 'Undo', onClick: () => actions.addFoodLog(edit) } });
            onClose();
          }}
          onSave={(name, m) => {
            if (editQuick && edit) {
              actions.updateFoodLog(edit.id, { name, meal, ...m });
              toast.success('Saved');
              return onClose();
            }
            actions.addFoodLog({
              id: uid(),
              date,
              meal,
              foodId: `quick:${uid()}`,
              name,
              amount: 1,
              unit: 'serving',
              grams: 0,
              ...m,
              source: 'quick',
              loggedAt: Date.now(),
            });
            setAdded(`${name} · ${fmtKcal(m.kcal)} kcal`);
            back();
          }}
        />
      )}

      {step.kind === 'label' && (
        <AddFromLabel
          barcode={step.barcode}
          name={step.name}
          brand={step.brand}
          mistyped={step.mistyped}
          onSaved={(food) => setStep({ kind: 'amount', food })}
        />
      )}

      {step.kind === 'photo' && (
        <PhotoStep
          key={step.at}
          file={step.file}
          meal={meal}
          setMeal={setMeal}
          date={date}
          onRetake={(file) => setStep({ kind: 'photo', file, at: Date.now() })}
          onSaved={(text) => {
            setAdded(text);
            setQuery('');
            back();
          }}
        />
      )}

      {step.kind === 'scan' && <ScanStep onFound={(food) => setStep({ kind: 'amount', food })} onMissing={(s) => setStep({ kind: 'label', ...s })} />}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* search                                                               */
/* ------------------------------------------------------------------ */

type Remote = { q: string; foods: Food[]; state: 'loading' | 'done' | 'error' | 'offline' };
type AiFound = { q: string; foods: Food[]; state: 'loading' | 'done' };

function SearchStep({
  query,
  setQuery,
  onPick,
  onScan,
  onPhoto,
  onQuick,
  onLabel,
}: {
  query: string;
  setQuery: (q: string) => void;
  onPick: (food: Food, last?: { amount: number; unit: string }) => void;
  onScan: () => void;
  onPhoto: (file: File) => void;
  onQuick: () => void;
  onLabel: () => void;
}) {
  const { foodLogs } = useAppState();
  const local = useLocalFoods();
  // Foods you've had, as RepUp's full entry when it has one (all servings, the oil option).
  const recent = useMemo(() => {
    const byId = new Map(local?.index.map((s) => [s.food.id, s.food]));
    return recentFoods(foodLogs).map((r) => ({ ...r, food: byId.get(r.food.id) ?? r.food }));
  }, [foodLogs, local]);
  const lastOf = useMemo(() => new Map(recent.map((r) => [r.food.id, r.last])), [recent]);
  const q = query.trim();
  const [remote, setRemote] = useState<Remote | null>(null);

  // RepUp's own list + foods you've had: instant, works offline.
  const instant = useMemo(() => {
    if (!q) return [];
    const mine = searchFoods(
      recent.map((r) => makeSearchable(r.food)),
      q,
      6,
    );
    const fromList = local ? searchFoods(local.index, q, 30, local.boost) : [];
    const seen = new Set(mine.map((f) => f.id));
    return [...mine, ...fromList.filter((f) => !seen.has(f.id))];
  }, [q, recent, local]);

  // The shared list + USDA: a moment later, while you keep typing.
  useEffect(() => {
    if (q.length < 3) return setRemote(null); // 1–2 letters: RepUp's own list is enough (saves USDA's hourly limit)
    if (typeof navigator !== 'undefined' && !navigator.onLine) return setRemote({ q, foods: [], state: 'offline' });
    setRemote((r) => (r?.q === q ? r : { q, foods: r?.foods ?? [], state: 'loading' }));
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/food/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        const data = res.ok ? ((await res.json()) as { foods: Food[] }) : null;
        setRemote({ q, foods: data?.foods ?? [], state: data ? 'done' : 'error' });
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setRemote({ q, foods: [], state: navigator.onLine ? 'error' : 'offline' });
      }
    }, 450);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const more = useMemo(() => {
    if (!remote || remote.q !== q) return [];
    const shown = new Set(instant.map((f) => f.id));
    const names = new Set(instant.map((f) => f.name.toLowerCase()));
    return remote.foods.filter((f) => !shown.has(f.id) && !names.has(f.name.toLowerCase()));
  }, [remote, q, instant]);

  // No food that really is what was typed: the AI is asked (once per search, for everyone).
  const [ai, setAi] = useState<AiFound | null>(null);
  const searchables = useMemo(() => new Map(local?.index.map((s) => [s.food.id, s])), [local]);
  const askAi = useMemo(
    () =>
      !!local &&
      remote?.q === q &&
      remote.state === 'done' &&
      foodWords(q).join('').length >= 3 &&
      ![...instant, ...more].some((f) => strongMatch(q, searchables.get(f.id) ?? makeSearchable(f))),
    [local, remote, q, instant, more, searchables],
  );
  useEffect(() => {
    if (!askAi) return;
    setAi({ q, foods: [], state: 'loading' });
    const ctrl = new AbortController();
    let tries = 0;
    let t: ReturnType<typeof setTimeout>;
    const ask = async () => {
      try {
        const res = await fetch(`/api/food/ai?q=${encodeURIComponent(q)}`, { signal: ctrl.signal });
        const data = res.ok ? ((await res.json()) as { foods?: Food[]; pending?: boolean }) : null;
        if (data?.pending && ++tries < 12) return void (t = setTimeout(ask, 2000));
        setAi({ q, foods: Array.isArray(data?.foods) ? data.foods : [], state: 'done' });
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setAi({ q, foods: [], state: 'done' });
      }
    };
    t = setTimeout(ask, 700);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [askAi, q]);
  const fromAi = useMemo(() => {
    if (ai?.q !== q) return [];
    const shown = new Set([...instant, ...more].map((f) => f.id));
    return ai.foods.filter((f) => !shown.has(f.id));
  }, [ai, q, instant, more]);

  const loading = !!q && (!local || (q.length >= 3 && (!remote || remote.q !== q || remote.state === 'loading')) || (askAi && (ai?.q !== q || ai.state === 'loading')));
  const nothing = !!q && !instant.length && !more.length && !fromAi.length && !loading;

  return (
    <>
      <InputGroup className="h-11">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          autoFocus
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          placeholder="Search food: roti, dal, paneer…"
          aria-label="Search food"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="text-base"
        />
        <InputGroupAddon align="inline-end">
          <PhotoPicker onPhoto={onPhoto}>
            {(open) => (
              <InputGroupButton size="icon-sm" onClick={open} aria-label="Take a photo of your food" title="Take a photo of your food">
                <Camera />
              </InputGroupButton>
            )}
          </PhotoPicker>
          <InputGroupButton size="icon-sm" onClick={onScan} aria-label="Scan a barcode" title="Scan a barcode">
            <ScanBarcode />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>

      {!q && (
        <>
          {recent.length > 0 ? (
            <FoodList title="Recent" foods={recent.map((r) => r.food)} lastOf={lastOf} onPick={onPick} />
          ) : (
            <p className="py-4 text-center text-sm text-muted-foreground">
              Type a food, scan the barcode on a pack, or take a photo of your plate.
              <br />
              Indian food, fruits, packaged snacks: 2,000+ foods, and any other food you search.
            </p>
          )}
        </>
      )}

      {fromAi.length > 0 && <FoodList title="Best matches" foods={fromAi} lastOf={lastOf} onPick={onPick} />}
      {instant.length > 0 && (
        <FoodList title={fromAi.length ? 'Other foods' : more.length || loading ? 'Best matches' : undefined} foods={instant} lastOf={lastOf} onPick={onPick} />
      )}

      {!!q && (
        <>
          {more.length > 0 && <FoodList title="More foods" foods={more} lastOf={lastOf} onPick={onPick} />}
          {loading && (
            <p className="flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground">
              <Loader2 className="size-3.5 animate-spin" /> Searching more foods…
            </p>
          )}
          {remote?.q === q && remote.state === 'offline' && (
            <p className="text-center text-xs text-muted-foreground">You’re offline: showing RepUp’s own list.</p>
          )}
          {remote?.q === q && remote.state === 'error' && (
            <p className="text-center text-xs text-muted-foreground">Couldn’t search more foods right now. Showing RepUp’s own list.</p>
          )}
        </>
      )}

      {nothing && <p className="pt-2 text-center text-sm text-muted-foreground">No food found for “{q}”.</p>}

      <div className="grid grid-cols-2 gap-2 pt-1">
        <Button variant="outline" className="h-auto flex-col gap-0.5 py-2.5 whitespace-normal" onClick={onLabel}>
          <span className="flex items-center gap-1.5 text-sm">
            <Tag /> Add from label
          </span>
          <span className="text-[11px] font-normal text-muted-foreground">Saved for everyone</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-0.5 py-2.5 whitespace-normal" onClick={onQuick}>
          <span className="flex items-center gap-1.5 text-sm">
            <PenLine /> Quick add
          </span>
          <span className="text-[11px] font-normal text-muted-foreground">Just type calories</span>
        </Button>
      </div>
    </>
  );
}

function FoodList({
  title,
  foods,
  lastOf,
  onPick,
}: {
  title?: string;
  foods: Food[];
  lastOf: Map<string, { amount: number; unit: string; grams: number }>;
  onPick: (food: Food, last?: { amount: number; unit: string }) => void;
}) {
  return (
    <section className="flex flex-col gap-1.5">
      {title && <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h3>}
      <Card className="gap-0 overflow-hidden py-0">
        <ItemGroup className="gap-0 divide-y">
          {foods.map((f) => {
            const last = lastOf.get(f.id);
            const s = f.servings[0];
            const grams = last?.grams ?? s?.grams ?? 100;
            const what = last ? amountLabel(last.amount, last.unit) : s ? `1 ${s.label} (${s.grams} ${f.liquid ? 'ml' : 'g'})` : `100 ${f.liquid ? 'ml' : 'g'}`;
            return (
              <Item key={f.id} asChild size="sm" className="flex-nowrap rounded-none px-3 text-left hover:bg-muted/50">
                <button type="button" onClick={() => onPick(f, last)}>
                  <ItemContent className="min-w-0 gap-0.5">
                    <ItemTitle className="w-full">
                      <span className="truncate">{f.name}</span>
                      <SourceBadge food={f} />
                    </ItemTitle>
                    <ItemDescription className="truncate text-xs">
                      {f.brand ? `${f.brand} · ` : ''}
                      {what} · {fmtKcal(nutrientsFor(f, grams).kcal)} kcal
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <ChevronRight className="size-4 text-muted-foreground/60" />
                  </ItemActions>
                </button>
              </Item>
            );
          })}
        </ItemGroup>
      </Card>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* how much                                                             */
/* ------------------------------------------------------------------ */

function AmountStep({
  food,
  startAmount,
  startUnit,
  meal,
  setMeal,
  edit,
  date,
  onSaved,
  onDeleted,
}: {
  food: Food;
  startAmount?: number;
  startUnit?: string;
  meal: Meal;
  setMeal: (m: Meal) => void;
  edit?: FoodLog;
  date: string;
  onSaved: (text: string) => void;
  onDeleted: () => void;
}) {
  const base = food.liquid ? 'ml' : 'g';
  const units = useMemo(() => [...food.servings, { label: base, grams: 1 }], [food, base]);
  const known = units.find((u) => u.label === startUnit);
  const first = known ?? units[0];
  const [unit, setUnit] = useState(first.label);
  // Last time's amount only makes sense in last time's unit.
  const [amount, setAmount] = useState<number | null>(known && startAmount ? startAmount : first.grams === 1 ? 100 : 1);
  const [oil, setOil] = useState<OilLevel>('normal');
  const unitGrams = units.find((u) => u.label === unit)?.grams ?? 1;
  const isWeight = unitGrams === 1 && unit === base;
  const grams = r1((amount ?? 0) * unitGrams);
  const n = nutrientsFor(food, grams, oil);
  const valid = grams > 0 && grams <= 5000;
  const step = isWeight ? 10 : 0.5;

  const changeUnit = (label: string) => {
    const u = units.find((x) => x.label === label);
    if (!u) return;
    // Keep roughly the same amount of food when switching units.
    const next = grams > 0 ? grams / u.grams : u.grams === 1 ? 100 : 1;
    setUnit(label);
    setAmount(u.grams === 1 ? Math.max(1, Math.round(next)) : Math.max(0.5, Math.round(next * 2) / 2));
  };

  const save = () => {
    if (!valid || amount === null) return;
    const name = food.brand && !food.name.toLowerCase().includes(food.brand.toLowerCase()) ? `${food.name} · ${food.brand}` : food.name;
    const micro = microFor(food, grams);
    const entry = { meal, foodId: food.id, name: name.slice(0, 160), amount: r1(amount * 100) / 100, unit, grams, ...n, source: food.kind, ...(micro ? { micro } : {}) };
    if (edit) {
      actions.updateFoodLog(edit.id, entry);
      toast.success('Saved');
    } else {
      actions.addFoodLog({ id: uid(), date, ...entry, loggedAt: Date.now() });
    }
    onSaved(`${food.name} · ${fmtKcal(n.kcal)} kcal`);
  };

  const remove = () => {
    if (!edit) return;
    actions.deleteFoodLog(edit.id);
    toast('Food removed', { action: { label: 'Undo', onClick: () => actions.addFoodLog(edit) } });
    onDeleted();
  };

  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold leading-snug">{food.name}</p>
          {food.brand && <p className="text-xs text-muted-foreground">{food.brand}</p>}
        </div>
        <SourceBadge food={food} className="mt-0.5" />
      </div>

      {units.length > 1 && (
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1.5}
          value={unit}
          onValueChange={(v) => v && changeUnit(v)}
          aria-label="Unit"
          className="flex w-full flex-wrap justify-start"
        >
          {units.map((u) => (
            <ToggleGroupItem
              key={u.label}
              value={u.label}
              className="h-9 rounded-lg px-3 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
            >
              {u.label === base ? (base === 'ml' ? 'millilitres' : 'grams') : `${u.label} · ${u.grams} ${base}`}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}

      <div className="flex items-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="size-10 shrink-0"
          aria-label="Less"
          disabled={(amount ?? 0) <= step}
          onClick={() => setAmount((a) => Math.max(step, r1((a ?? 0) - step)))}
        >
          <Minus />
        </Button>
        <div className="flex-1">
          <NumberField label={isWeight ? `How much (${base})` : `How many (${unit})`} value={amount} onValue={setAmount} decimal />
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="size-10 shrink-0"
          aria-label="More"
          onClick={() => setAmount((a) => r1((a ?? 0) + step))}
        >
          <Plus />
        </Button>
      </div>

      {food.oil && (
        <Field className="gap-1.5">
          <FieldLabel className="text-xs font-normal text-muted-foreground">Oil / ghee in it</FieldLabel>
          <ToggleGroup type="single" variant="outline" spacing={0} value={oil} onValueChange={(v) => v && setOil(v as OilLevel)} className="w-full">
            {(['less', 'normal', 'extra'] as const).map((o) => (
              <ToggleGroupItem key={o} value={o} className="h-9 flex-1 capitalize data-[state=on]:bg-accent data-[state=on]:text-accent-foreground">
                {o}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </Field>
      )}

      <Card className="flex-row items-center justify-between gap-3 bg-muted/40 px-4 py-3">
        <div>
          <div className="text-2xl font-semibold tabular">{valid ? fmtKcal(n.kcal) : '–'}</div>
          <div className="text-xs text-muted-foreground">kcal{valid && !isWeight ? ` · ${grams} ${base}` : ''}</div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center text-xs">
          {(
            [
              ['Protein', n.protein],
              ['Carbs', n.carbs],
              ['Fat', n.fat],
            ] as const
          ).map(([k, v]) => (
            <div key={k}>
              <div className="text-sm font-semibold tabular">{valid ? `${Math.round(v)} g` : '–'}</div>
              <div className="text-muted-foreground">{k}</div>
            </div>
          ))}
        </div>
      </Card>

      <MealPicker meal={meal} setMeal={setMeal} />

      <div className="flex gap-2">
        {edit && (
          <Button variant="outline" className="h-11 text-destructive" onClick={remove} aria-label="Remove food">
            <Trash2 />
          </Button>
        )}
        <Button className="h-11 flex-1 text-base" disabled={!valid} onClick={save}>
          {edit ? 'Save' : `Add to ${MEAL_LABELS[meal]}`}
        </Button>
      </div>
      <MoreNutrients food={food} grams={valid ? grams : 0} />
      {food.approx && (
        <p className="-mt-1 text-center text-[11px] text-muted-foreground">Home-style recipe: real calories change with how it’s made.</p>
      )}
    </>
  );
}

/** "More nutrients" under the amount: fibre, sugar, sodium… for this amount (only those the source has). */
function MoreNutrients({ food, grams }: { food: Food; grams: number }) {
  const [open, setOpen] = useState(false);
  const micro = microFor(food, grams);
  const rows = NUTRIENTS.filter((n) => micro?.[n.key] !== undefined);
  if (!rows.length) return null;
  return (
    <div className="-mt-1 rounded-lg border">
      <button type="button" className="flex w-full items-center justify-between px-3 py-2 text-sm font-medium" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        More nutrients ({rows.length})
        <ChevronRight className={cn('size-4 text-muted-foreground transition-transform', open && 'rotate-90')} />
      </button>
      {open && (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t px-3 py-2.5 text-xs">
          {rows.map((n) => (
            <div key={n.key} className="flex justify-between gap-2">
              <dt className="text-muted-foreground">{n.label}</dt>
              <dd className="font-medium tabular">
                {fmtNutrient(micro![n.key]!, n.unit)} {n.unit}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* photo of the plate                                                   */
/* ------------------------------------------------------------------ */

/** Opens the camera (or the gallery) and hands back the chosen photo. Needs internet. */
function PhotoPicker({ onPhoto, children }: { onPhoto: (file: File) => void; children: (open: () => void) => React.ReactNode }) {
  const input = useRef<HTMLInputElement>(null);
  const open = () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return void toast.error('You’re offline. Food photos need internet.');
    input.current?.click();
  };
  return (
    <>
      {children(open)}
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = ''; // the same photo can be picked again
          if (file) onPhoto(file);
        }}
      />
    </>
  );
}

type PhotoRow = PhotoFood & { key: number };
type PhotoState = { kind: 'reading' } | { kind: 'done'; rows: PhotoRow[]; left: number } | { kind: 'error'; message: string; left?: number };

/**
 * A photo of the plate → the foods in it with an amount each (estimated by AI,
 * numbers from RepUp's lists where they have the food). Fix any amount, remove
 * anything wrong, then add them all at once. The photo isn't saved anywhere.
 */
function PhotoStep({
  file,
  meal,
  setMeal,
  date,
  onRetake,
  onSaved,
}: {
  file: File;
  meal: Meal;
  setMeal: (m: Meal) => void;
  date: string;
  onRetake: (file: File) => void;
  onSaved: (text: string) => void;
}) {
  const [state, setState] = useState<PhotoState>({ kind: 'reading' });
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    const ctrl = new AbortController();
    void (async () => {
      let photo: Blob;
      try {
        photo = await shrinkPhoto(file);
      } catch (e) {
        return setState({ kind: 'error', message: (e as Error).message });
      }
      try {
        const res = await checkFoodPhoto(photo, ctrl.signal);
        if ('error' in res) return setState({ kind: 'error', message: res.error, left: res.left });
        setState({ kind: 'done', left: res.left, rows: res.items.map((it, i) => ({ ...it, key: i })) });
      } catch {
        /* the sheet was closed */
      }
    })();
    return () => {
      ctrl.abort();
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const rows = state.kind === 'done' ? state.rows : [];
  const setRows = (f: (rows: PhotoRow[]) => PhotoRow[]) => setState((s) => (s.kind === 'done' ? { ...s, rows: f(s.rows) } : s));
  const valid = rows.length > 0 && rows.every((r) => r.grams > 0 && r.grams <= 5000);
  const total = sumMacros(rows.map((r) => nutrientsFor(r.food, r.grams > 0 ? r.grams : 0)));

  const addAll = () => {
    if (!valid) return;
    const now = Date.now();
    rows.forEach((r, i) => {
      const { food, grams } = r;
      const n = nutrientsFor(food, grams);
      const micro = microFor(food, grams);
      const name = food.brand && !food.name.toLowerCase().includes(food.brand.toLowerCase()) ? `${food.name} · ${food.brand}` : food.name;
      actions.addFoodLog({
        id: uid(),
        date,
        meal,
        foodId: food.id,
        name: name.slice(0, 160),
        amount: grams,
        unit: food.liquid ? 'ml' : 'g',
        grams,
        ...n,
        source: food.kind,
        ...(micro ? { micro } : {}),
        loggedAt: now + i, // keeps the photo's order in the diary
      });
    });
    onSaved(rows.length === 1 ? `${rows[0].food.name} · ${fmtKcal(total.kcal)} kcal` : `${rows.length} foods · ${fmtKcal(total.kcal)} kcal`);
  };

  const left = state.kind === 'reading' ? null : state.left;

  return (
    <>
      <div className="flex items-center gap-3">
        {preview && (
          // A local preview of the photo on the phone (never uploaded for display).
          <img src={preview} alt="Your food photo" className="size-16 shrink-0 rounded-lg border object-cover" />
        )}
        <div className="min-w-0 text-sm">
          {state.kind === 'reading' && (
            <p className="flex items-center gap-2 font-medium">
              <Loader2 className="size-4 animate-spin" /> Checking your food…
            </p>
          )}
          {state.kind === 'done' && rows.length > 0 && <p className="font-medium">Amounts are estimated from the photo: fix any that look off.</p>}
          {state.kind === 'done' && !state.rows.length && <p className="font-medium">No food found in this photo. Try a closer photo of the plate, or search instead.</p>}
          {state.kind === 'error' && <p className="font-medium text-destructive">{state.message}</p>}
          {left !== null && left !== undefined && (
            <p className="text-xs text-muted-foreground">
              {left} of {PHOTO_DAILY} photos left today
            </p>
          )}
        </div>
      </div>

      {state.kind === 'done' && rows.length > 0 && (
        <>
          <Card className="shrink-0 gap-0 overflow-hidden py-0">
            <ItemGroup className="gap-0 divide-y">
              {rows.map((r) => (
                <PhotoFoodRow
                  key={r.key}
                  row={r}
                  onGrams={(g) => setRows((all) => all.map((x) => (x.key === r.key ? { ...x, grams: g } : x)))}
                  onRemove={() => setRows((all) => all.filter((x) => x.key !== r.key))}
                />
              ))}
            </ItemGroup>
          </Card>

          <Card className="shrink-0 flex-row items-center justify-between gap-3 bg-muted/40 px-4 py-3">
            <div>
              <div className="text-2xl font-semibold tabular">{valid ? fmtKcal(total.kcal) : '–'}</div>
              <div className="text-xs text-muted-foreground">kcal in all</div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              {(
                [
                  ['Protein', total.protein],
                  ['Carbs', total.carbs],
                  ['Fat', total.fat],
                ] as const
              ).map(([k, v]) => (
                <div key={k}>
                  <div className="text-sm font-semibold tabular">{valid ? `${Math.round(v)} g` : '–'}</div>
                  <div className="text-muted-foreground">{k}</div>
                </div>
              ))}
            </div>
          </Card>

          <MealPicker meal={meal} setMeal={setMeal} />

          <Button className="h-11 text-base" disabled={!valid} onClick={addAll}>
            {rows.length === 1 ? `Add to ${MEAL_LABELS[meal]}` : `Add all ${rows.length} to ${MEAL_LABELS[meal]}`}
          </Button>
        </>
      )}

      {state.kind !== 'reading' && left !== 0 && (
        <PhotoPicker onPhoto={onRetake}>
          {(open) => (
            <Button variant="outline" className="h-10" onClick={open}>
              <Camera /> {state.kind === 'done' && rows.length > 0 ? 'Take another photo' : 'Try another photo'}
            </Button>
          )}
        </PhotoPicker>
      )}
    </>
  );
}

/** One food from the photo: its amount can be fixed, or it can be removed. */
function PhotoFoodRow({ row, onGrams, onRemove }: { row: PhotoRow; onGrams: (g: number) => void; onRemove: () => void }) {
  const { food, grams, portion } = row;
  const unit = food.liquid ? 'ml' : 'g';
  const n = nutrientsFor(food, grams > 0 ? grams : 0);
  return (
    <div className="flex flex-col gap-2 px-3 py-2.5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-medium">
            <span className="truncate">{food.name}</span>
            <SourceBadge food={food} />
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {portion ? `${portion} · ` : ''}
            {grams > 0 ? `${fmtKcal(n.kcal)} kcal · P ${Math.round(n.protein)} · C ${Math.round(n.carbs)} · F ${Math.round(n.fat)}` : 'Enter an amount'}
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" className="-mr-1 shrink-0 text-muted-foreground" aria-label={`Remove ${food.name}`} onClick={onRemove}>
          <X />
        </Button>
      </div>
      <div className="flex items-end gap-2">
        <Button type="button" variant="outline" size="icon" className="size-10 shrink-0" aria-label={`Less ${food.name}`} disabled={grams <= 10} onClick={() => onGrams(Math.max(10, grams - 10))}>
          <Minus />
        </Button>
        <div className="flex-1">
          <NumberField label={`${food.name} (${unit})`} hideLabel value={grams > 0 ? grams : null} onValue={(v) => onGrams(v === null ? 0 : Math.min(5000, Math.round(v)))} />
        </div>
        <span className="pb-2.5 text-sm text-muted-foreground">{unit}</span>
        <Button type="button" variant="outline" size="icon" className="size-10 shrink-0" aria-label={`More ${food.name}`} disabled={grams >= 5000} onClick={() => onGrams(Math.min(5000, grams + 10))}>
          <Plus />
        </Button>
      </div>
    </div>
  );
}

function MealPicker({ meal, setMeal }: { meal: Meal; setMeal: (m: Meal) => void }) {
  return (
    <ToggleGroup type="single" variant="outline" spacing={0} value={meal} onValueChange={(v) => v && setMeal(v as Meal)} aria-label="Meal" className="w-full">
      {MEALS.map((m) => (
        <ToggleGroupItem key={m} value={m} className="h-9 flex-1 px-1 text-xs data-[state=on]:bg-accent data-[state=on]:text-accent-foreground">
          {MEAL_LABELS[m]}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

/* ------------------------------------------------------------------ */
/* quick add / add from label / barcode                                 */
/* ------------------------------------------------------------------ */

function QuickAdd({
  edit,
  meal,
  setMeal,
  onSave,
  onDelete,
}: {
  edit?: FoodLog;
  meal: Meal;
  setMeal: (m: Meal) => void;
  onSave: (name: string, m: { kcal: number; protein: number; carbs: number; fat: number }) => void;
  onDelete: () => void;
}) {
  const [name, setName] = useState(edit && edit.name !== 'Quick add' ? edit.name : '');
  const [kcal, setKcal] = useState<number | null>(edit?.kcal ?? null);
  const [p, setP] = useState<number | null>(edit?.protein || null);
  const [c, setC] = useState<number | null>(edit?.carbs || null);
  const [f, setF] = useState<number | null>(edit?.fat || null);
  const ok = !!kcal && kcal > 0 && kcal <= 5000;
  return (
    <>
      {!edit && <p className="text-sm text-muted-foreground">For a meal out or anything you only know the calories of. It’s saved just for you.</p>}
      <Field className="gap-1">
        <FieldLabel htmlFor="quick-name" className="text-xs font-normal text-muted-foreground">
          What was it? (optional)
        </FieldLabel>
        <Input id="quick-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Wedding dinner" className="h-10" maxLength={80} />
      </Field>
      <NumberField label="Calories (kcal)" value={kcal} onValue={setKcal} placeholder="500" />
      <div className="grid grid-cols-3 gap-2">
        <NumberField label="Protein g" value={p} onValue={setP} decimal placeholder="–" />
        <NumberField label="Carbs g" value={c} onValue={setC} decimal placeholder="–" />
        <NumberField label="Fat g" value={f} onValue={setF} decimal placeholder="–" />
      </div>
      {edit && <MealPicker meal={meal} setMeal={setMeal} />}
      <div className="flex gap-2">
        {edit && (
          <Button variant="outline" className="h-11 text-destructive" onClick={onDelete} aria-label="Remove food">
            <Trash2 />
          </Button>
        )}
        <Button
          className="h-11 flex-1 text-base"
          disabled={!ok}
          onClick={() => onSave(name.trim() || 'Quick add', { kcal: Math.round(kcal!), protein: p ?? 0, carbs: c ?? 0, fat: f ?? 0 })}
        >
          {edit ? 'Save' : `Add ${ok ? `${fmtKcal(kcal!)} kcal` : ''}`}
        </Button>
      </div>
    </>
  );
}


/** A food typed from its pack label. Shared with everyone (marked "User added") once the numbers add up. */
function AddFromLabel({
  barcode: scanned,
  name: startName,
  brand: startBrand,
  mistyped,
  onSaved,
}: {
  barcode?: string;
  name?: string;
  brand?: string;
  mistyped?: boolean;
  onSaved: (f: Food) => void;
}) {
  const [name, setName] = useState(startName ?? '');
  const [brand, setBrand] = useState(startBrand ?? '');
  const [barcode, setBarcode] = useState(scanned ?? '');
  const [liquid, setLiquid] = useState(false);
  const [kcal, setKcal] = useState<number | null>(null);
  const [p, setP] = useState<number | null>(null);
  const [c, setC] = useState<number | null>(null);
  const [f, setF] = useState<number | null>(null);
  const [serving, setServing] = useState<number | null>(null);
  const [fiber, setFiber] = useState<number | null>(null);
  const [sugar, setSugar] = useState<number | null>(null);
  const [satFat, setSatFat] = useState<number | null>(null);
  const [sodium, setSodium] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [tried, setTried] = useState(false);
  // Protein, carbs or fat left empty count as 0 (leafy greens, sugar, oil).
  const filled = name.trim().length >= 2 && kcal !== null;
  const per100 = { kcal: kcal ?? 0, protein: p ?? 0, carbs: c ?? 0, fat: f ?? 0 };
  const adds = filled && believable(per100);
  const unit = liquid ? 'ml' : 'g';

  const save = async () => {
    if (!adds) return setTried(true);
    setSaving(true);
    const servings = serving && serving > 0 && serving <= 2000 ? [{ label: 'serving', grams: serving }] : [];
    const micro = cleanMicro({ fiber, sugar, satFat, sodium });
    const res = await shareFood({ name, brand, barcode, per100, servings, liquid, micro });
    if (res.status === 'shared') toast.success('Saved. Everyone can find it now');
    else if (res.status === 'known') toast.success('This barcode was already in the list: using its label values');
    else if (res.status === 'limit') toast.error('You’ve added a lot of foods today. It’s saved just for you.');
    // Offline or not shared: still usable, just for you.
    const food: Food = res.food ?? { id: `quick:${uid()}`, name: name.trim(), brand: brand.trim() || undefined, kind: 'quick', per100, servings, liquid, micro };
    setSaving(false);
    onSaved(food);
  };

  return (
    <>
      {scanned ? (
        <p className="rounded-lg bg-accent/60 px-3 py-2 text-sm text-accent-foreground">
          {mistyped ? (
            <>
              Barcode <b className="tabular">{scanned}</b> doesn’t look right: check the numbers under the barcode and try again. Or copy the
              food from its label here.
            </>
          ) : (
            <>
              Barcode <b className="tabular">{scanned}</b> isn’t in the food list yet. Copy the numbers from the pack once, and it will scan
              straight away for you and everyone after that.
            </>
          )}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">Copy the numbers from the nutrition table on the pack. Everyone using RepUp will be able to find it.</p>
      )}
      <Field className="gap-1">
        <FieldLabel htmlFor="label-name" className="text-xs font-normal text-muted-foreground">
          Food name
        </FieldLabel>
        <Input id="label-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Masala oats" className="h-10" maxLength={120} />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field className="gap-1">
          <FieldLabel htmlFor="label-brand" className="text-xs font-normal text-muted-foreground">
            Brand (optional)
          </FieldLabel>
          <Input id="label-brand" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Brand" className="h-10" maxLength={80} />
        </Field>
        <Field className="gap-1">
          <FieldLabel htmlFor="label-code" className="text-xs font-normal text-muted-foreground">
            Barcode (optional)
          </FieldLabel>
          <Input
            id="label-code"
            inputMode="numeric"
            value={barcode}
            readOnly={!!scanned}
            onChange={(e) => setBarcode(e.target.value.replace(/\D/g, '').slice(0, 14))}
            className="h-10 tabular"
          />
        </Field>
      </div>
      <ToggleGroup type="single" variant="outline" spacing={0} value={liquid ? 'ml' : 'g'} onValueChange={(v) => v && setLiquid(v === 'ml')} className="w-full">
        <ToggleGroupItem value="g" className="h-9 flex-1 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground">
          Per 100 g
        </ToggleGroupItem>
        <ToggleGroupItem value="ml" className="h-9 flex-1 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground">
          Per 100 ml (drink)
        </ToggleGroupItem>
      </ToggleGroup>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <NumberField label="Energy (kcal)" value={kcal} onValue={setKcal} decimal />
        <NumberField label="Protein (g)" value={p} onValue={setP} decimal placeholder="0" />
        <NumberField label="Carbs (g)" value={c} onValue={setC} decimal placeholder="0" />
        <NumberField label="Fat (g)" value={f} onValue={setF} decimal placeholder="0" />
      </div>
      <NumberField label={`One serving (${unit}), optional`} value={serving} onValue={setServing} decimal placeholder="30" />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <NumberField label="Fibre (g), optional" value={fiber} onValue={setFiber} decimal />
        <NumberField label="Sugar (g), optional" value={sugar} onValue={setSugar} decimal />
        <NumberField label="Sat. fat (g), optional" value={satFat} onValue={setSatFat} decimal />
        <NumberField label="Sodium (mg), optional" value={sodium} onValue={setSodium} decimal />
      </div>
      {tried && filled && !adds && (
        <FieldDescription className="rounded-lg bg-warning-soft px-3 py-2 text-xs text-warning">
          These numbers don’t add up. Check the label: calories should be about 4 × protein + 4 × carbs + 9 × fat (here{' '}
          {Math.round(4 * per100.protein + 4 * per100.carbs + 9 * per100.fat)}). Use the “per 100 {unit}” column, not per serving.
        </FieldDescription>
      )}
      <Button className="h-11 text-base" disabled={!filled || saving} onClick={() => void save()}>
        {saving ? <Loader2 className="animate-spin" /> : null} Save food
      </Button>
    </>
  );
}

/** What RepUp's server says about a barcode, or null when it couldn't answer (then the app asks Open Food Facts itself). */
async function lookupOnServer(code: string): Promise<BarcodeResult | 'signed-out' | null> {
  try {
    const res = await fetch(`/api/food/barcode?barcode=${code}`, { headers: { Accept: 'application/json' } });
    if (res.status === 401) return 'signed-out';
    if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) return null;
    const data = (await res.json()) as BarcodeResult | { error: string };
    return 'found' in data ? data : null;
  } catch {
    return null;
  }
}

/** Last try (the person isn't told): RepUp's server searches the internet for the barcode (10–30 seconds). Null when it couldn't answer. */
async function lookupOnWeb(code: string): Promise<BarcodeResult | null> {
  try {
    const res = await fetch(`/api/food/barcode/web?barcode=${code}`, { method: 'POST', headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(70_000) });
    if (!res.ok || !res.headers.get('content-type')?.includes('application/json')) return null;
    const data = (await res.json()) as BarcodeResult | { error: string };
    return 'found' in data ? data : null;
  } catch {
    return null;
  }
}

/** Backup: the same lookup straight from the phone (Open Food Facts allows it). */
async function lookupOnOff(code: string): Promise<BarcodeResult> {
  for (const c of barcodeVariants(code)) {
    const product = await fetchOffProduct(c);
    if (product) return foodFromOff(c, product);
  }
  return { found: false };
}

/** Why a scanned barcode goes to the label form. */
interface Missing {
  barcode: string;
  name?: string;
  brand?: string;
  /** The check digit is wrong: probably typed wrong. */
  mistyped?: boolean;
}

function ScanStep({ onFound, onMissing }: { onFound: (f: Food) => void; onMissing: (s: Missing) => void }) {
  const [busy, setBusy] = useState(false);
  const [busyText, setBusyText] = useState<string>();
  const [key, setKey] = useState(0);
  const busyRef = useRef(false);
  const look = async (code: string) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    // A new pack can take a while: say so, so it doesn't look stuck.
    const slow = setTimeout(() => setBusyText('Still looking… almost there'), 6000);
    try {
      if (!navigator.onLine) throw new Error('offline');
      let result = await lookupOnServer(code);
      if (result === 'signed-out') {
        toast.error('You’ve been signed out. Log in again to look up barcodes.');
        return setKey((k) => k + 1);
      }
      if (!result) {
        result = await lookupOnOff(code);
        // Found by the phone itself: add it to the shared list too, so it's there for everyone next time.
        if (result.found) void shareFood({ ...result.food, barcode: result.food.id.replace(/^off:/, '') });
      }
      // Nobody has it yet: quietly look for it on the internet too (found → saved for everyone).
      // The person just sees "Looking it up…".
      if (!result.found && validGtin(code)) {
        const online = await lookupOnWeb(code);
        if (online) result = online.found ? online : { found: false, name: result.name ?? online.name, brand: result.brand ?? online.brand };
      }
      if (result.found) onFound(result.food);
      else {
        // The label form says why (no toast: it would cover the form).
        onMissing({ barcode: code, name: result.name, brand: result.brand, mistyped: !validGtin(code) });
      }
    } catch {
      toast.error(navigator.onLine ? 'Couldn’t look up that barcode. Check your internet and try again, or search by name.' : 'You’re offline. Search by name instead.');
      setKey((k) => k + 1); // restart the camera
    } finally {
      clearTimeout(slow);
      busyRef.current = false;
      setBusy(false);
      setBusyText(undefined);
    }
  };
  return <BarcodeScanner key={key} busy={busy} busyText={busyText} onCode={(c) => void look(c)} />;
}

