'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Loader2, Plus, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { DEFAULT_EXERCISES } from '@/lib/data/defaults';
import { believable } from '@/lib/food/core';
import { FOODS } from '@/lib/food/foods';
import { EQUIPMENT, MUSCLES } from '@/lib/types';
import { Modal } from '../Modal';
import { adminApi, type AdminFoodFull, type AdminSharedExercise } from './api';

/**
 * Admin forms for the shared lists. Saving goes to database functions that
 * check "is this an admin?" and every value themselves (see
 * supabase/migrations/*_admin_add_food_exercise.sql); the checks here are only
 * there to explain mistakes before sending.
 */

const num = (s: string) => (s.trim() === '' ? NaN : Number(s.replace(',', '.')));
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();

/** Built-in food names and other names, to warn before adding a food the app already has. */
const BUILT_IN_FOODS = new Map<string, string>();
for (const [name, aliases] of FOODS) {
  BUILT_IN_FOODS.set(norm(name), name);
  // "Roti / chapati (plain)" is also found as "roti" and "chapati".
  for (const part of name.replace(/\(.*?\)/g, '').split('/')) if (norm(part).length >= 3) BUILT_IN_FOODS.set(norm(part), name);
  for (const a of aliases.split(',')) if (a.trim()) BUILT_IN_FOODS.set(norm(a), name);
}
const BUILT_IN_EXERCISES = new Set(DEFAULT_EXERCISES.map((e) => norm(e.name)));

type ServingDraft = { label: string; grams: string };

/* ------------------------------------------------------------------ */
/* food                                                                 */
/* ------------------------------------------------------------------ */

/** Add a RepUp food (`foodId` null) or fix one in the shared list. */
export function AdminFoodForm({ foodId, onClose, onSaved }: { foodId: string | null; onClose: () => void; onSaved: (f: AdminFoodFull) => void }) {
  const id = useId();
  const [loaded, setLoaded] = useState(foodId === null);
  const [source, setSource] = useState<AdminFoodFull['source']>('repup');
  const [name, setName] = useState('');
  const [aliases, setAliases] = useState('');
  const [brand, setBrand] = useState('');
  const [barcode, setBarcode] = useState('');
  const [liquid, setLiquid] = useState(false);
  const [kcal, setKcal] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [servings, setServings] = useState<ServingDraft[]>([{ label: '', grams: '' }]);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  // Load once per food; a new onClose from the parent mustn't reload (and wipe) the form.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!foodId) return;
    let off = false;
    void adminApi.food(foodId).then((r) => {
      if (off) return;
      if (!r.data) {
        toast.error(r.error ?? 'Couldn’t open this food.');
        closeRef.current();
        return;
      }
      const f = r.data;
      setSource(f.source);
      setName(f.name);
      setAliases(f.aliases ?? '');
      setBrand(f.brand ?? '');
      setBarcode(f.barcode ?? '');
      setLiquid(f.liquid);
      setKcal(String(Number(f.kcal)));
      setProtein(String(Number(f.protein)));
      setCarbs(String(Number(f.carbs)));
      setFat(String(Number(f.fat)));
      setServings(f.servings.length ? f.servings.map((s) => ({ label: s.label, grams: String(s.grams) })) : [{ label: '', grams: '' }]);
      setLoaded(true);
    });
    return () => {
      off = true;
    };
  }, [foodId]);

  const unit = liquid ? 'ml' : 'g';
  const macros = { kcal: num(kcal), protein: num(protein), carbs: num(carbs), fat: num(fat) };
  const allNumbers = [macros.kcal, macros.protein, macros.carbs, macros.fat].every((v) => Number.isFinite(v) && v >= 0);
  const fromMacros = Math.round(4 * (macros.protein || 0) + 4 * (macros.carbs || 0) + 9 * (macros.fat || 0));
  const numbersOk = allNumbers && believable(macros);
  const filled = servings.filter((s) => s.label.trim() || s.grams.trim());
  const servingsOk = filled.every((s) => s.label.trim().length >= 1 && s.label.trim().length <= 40 && num(s.grams) >= 0.1 && num(s.grams) <= 5000);
  const nameOk = name.trim().length >= 2 && name.trim().length <= 120;
  const barcodeOk = barcode.trim() === '' || /^[0-9]{6,14}$/.test(barcode.trim());
  const builtIn = useMemo(() => (foodId ? undefined : BUILT_IN_FOODS.get(norm(name))), [foodId, name]);

  const save = async () => {
    setTried(true);
    if (!nameOk || !numbersOk || !servingsOk || !barcodeOk) return;
    setBusy(true);
    const res = await adminApi.saveFood({
      id: foodId,
      name: name.trim(),
      brand: brand.trim(),
      aliases: aliases.trim(),
      barcode: barcode.trim(),
      kcal: macros.kcal,
      protein: macros.protein,
      carbs: macros.carbs,
      fat: macros.fat,
      servings: filled.map((s) => ({ label: s.label.trim(), grams: num(s.grams) })),
      liquid,
    });
    setBusy(false);
    if (res.error || !res.data) return void toast.error(res.error ?? 'Couldn’t save. Please try again.');
    toast.success(foodId ? 'Food updated' : 'Food added. It shows in everyone’s search now.');
    onSaved(res.data);
  };

  return (
    <Modal
      title={foodId ? 'Edit food' : 'Add a food'}
      description={foodId ? 'Changes show in everyone’s search. Foods people already logged keep their numbers.' : 'It’s added as a ✓ RepUp food and shows in everyone’s search.'}
      onClose={onClose}
      footer={
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={() => void save()} disabled={busy || !loaded}>
            {busy && <Loader2 className="animate-spin" />} {foodId ? 'Save changes' : 'Add food'}
          </Button>
        </div>
      }
    >
      {!loaded ? (
        <div className="flex flex-col gap-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <Field data-invalid={(tried && !nameOk) || undefined}>
            <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
            <Input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value.slice(0, 120))} placeholder="e.g. Makhana, roasted" autoComplete="off" />
            {tried && !nameOk && <FieldError className="text-xs">Type a name (2 to 120 letters).</FieldError>}
            {builtIn && (
              <FieldDescription className="text-xs text-warning">
                “{builtIn}” is already built into the app. Add this only if it’s a different food.
              </FieldDescription>
            )}
          </Field>

          <Field>
            <FieldLabel htmlFor={`${id}-aliases`}>Other names (optional)</FieldLabel>
            <Input id={`${id}-aliases`} value={aliases} onChange={(e) => setAliases(e.target.value.slice(0, 200))} placeholder="Hindi / Hinglish, with commas: phool makhana, makhane" autoComplete="off" />
            <FieldDescription className="text-xs">People find the food by these words too.</FieldDescription>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor={`${id}-brand`}>Brand (optional)</FieldLabel>
              <Input id={`${id}-brand`} value={brand} onChange={(e) => setBrand(e.target.value.slice(0, 80))} placeholder="Packed food only" autoComplete="off" />
            </Field>
            <Field data-invalid={(tried && !barcodeOk) || undefined}>
              <FieldLabel htmlFor={`${id}-barcode`}>Barcode (optional)</FieldLabel>
              <Input id={`${id}-barcode`} value={barcode} onChange={(e) => setBarcode(e.target.value.replace(/\D/g, '').slice(0, 14))} inputMode="numeric" placeholder="8901234567890" autoComplete="off" />
              {tried && !barcodeOk && <FieldError className="text-xs">A barcode is 6 to 14 digits.</FieldError>}
            </Field>
          </div>

          <label className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-sm">
            <span>
              It’s a drink <span className="text-muted-foreground">(numbers per 100 ml)</span>
            </span>
            <Switch checked={liquid} onCheckedChange={setLiquid} aria-label="It’s a drink" />
          </label>

          <Field data-invalid={(tried && !numbersOk) || undefined}>
            <FieldLabel>Per 100 {unit}</FieldLabel>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(
                [
                  ['Calories (kcal)', kcal, setKcal],
                  ['Protein (g)', protein, setProtein],
                  ['Carbs (g)', carbs, setCarbs],
                  ['Fat (g)', fat, setFat],
                ] as const
              ).map(([label, value, set]) => (
                <label key={label} className="flex flex-col gap-1 text-xs text-muted-foreground">
                  {label}
                  <Input value={value} onChange={(e) => set(e.target.value.replace(/[^0-9.,]/g, '').slice(0, 6))} inputMode="decimal" placeholder="0" className="text-base text-foreground tabular" />
                </label>
              ))}
            </div>
            {allNumbers && !numbersOk ? (
              <FieldError className="text-xs">
                These don’t add up: protein, carbs and fat give about {fromMacros} kcal, but calories say {Math.round(macros.kcal)}. Check the label.
              </FieldError>
            ) : tried && !allNumbers ? (
              <FieldError className="text-xs">Fill in all four numbers.</FieldError>
            ) : (
              <FieldDescription className="text-xs">From the pack label or a food table, per 100 {unit}.</FieldDescription>
            )}
          </Field>

          <Field data-invalid={(tried && !servingsOk) || undefined}>
            <FieldLabel>Servings (optional)</FieldLabel>
            <div className="flex flex-col gap-2">
              {servings.map((s, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Input
                    value={s.label}
                    onChange={(e) => setServings((list) => list.map((x, j) => (j === i ? { ...x, label: e.target.value.slice(0, 40) } : x)))}
                    placeholder="katori, piece, glass"
                    aria-label={`Serving ${i + 1} name`}
                    className="min-w-0 flex-1"
                  />
                  <Input
                    value={s.grams}
                    onChange={(e) => setServings((list) => list.map((x, j) => (j === i ? { ...x, grams: e.target.value.replace(/[^0-9.,]/g, '').slice(0, 6) } : x)))}
                    inputMode="decimal"
                    placeholder={unit}
                    aria-label={`Serving ${i + 1} in ${unit}`}
                    className="w-20 text-base tabular"
                  />
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove serving ${i + 1}`}
                    onClick={() => setServings((list) => (list.length > 1 ? list.filter((_, j) => j !== i) : [{ label: '', grams: '' }]))}
                  >
                    <X />
                  </Button>
                </div>
              ))}
              {servings.length < 5 && (
                <Button variant="outline" size="sm" className="self-start" onClick={() => setServings((list) => [...list, { label: '', grams: '' }])}>
                  <Plus /> Add a serving
                </Button>
              )}
            </div>
            {tried && !servingsOk ? (
              <FieldError className="text-xs">Each serving needs a name and 0.1 to 5000 {unit}.</FieldError>
            ) : (
              <FieldDescription className="text-xs">Like 1 katori = 30 {unit}. People can always type {unit} too.</FieldDescription>
            )}
          </Field>

          {foodId && source !== 'repup' && (
            <p className="rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
              This food came from {source === 'usda' ? 'USDA' : source === 'user' ? 'a user' : source === 'ai' ? 'an AI estimate from a photo' : 'a pack label'}. Fixing it keeps that source.
            </p>
          )}
        </div>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ */
/* exercise                                                             */
/* ------------------------------------------------------------------ */

/** Add a shared exercise (`row` null) or fix one. */
export function AdminExerciseForm({
  row,
  onClose,
  onSaved,
}: {
  row: AdminSharedExercise | null;
  onClose: () => void;
  onSaved: (x: AdminSharedExercise) => void;
}) {
  const id = useId();
  const [name, setName] = useState(row?.name ?? '');
  const [muscle, setMuscle] = useState<string>(row?.muscle ?? 'Chest');
  const [equipment, setEquipment] = useState<string>(row?.equipment ?? 'Machine');
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);

  const nameOk = name.trim().length >= 2 && name.trim().length <= 60;
  const builtIn = BUILT_IN_EXERCISES.has(norm(name));

  const save = async () => {
    setTried(true);
    if (!nameOk || builtIn) return;
    setBusy(true);
    const res = await adminApi.saveSharedExercise({ id: row?.id ?? null, name: name.trim(), muscle, equipment });
    setBusy(false);
    if (res.error || !res.data) return void toast.error(res.error ?? 'Couldn’t save. Please try again.');
    toast.success(row ? 'Exercise updated' : 'Exercise added. It shows in everyone’s search now.');
    onSaved(res.data);
  };

  return (
    <Modal
      title={row ? 'Edit exercise' : 'Add an exercise'}
      description={row ? 'Changes show in search. People who already added it keep their own copy.' : 'It shows in everyone’s exercise search.'}
      onClose={onClose}
      footer={
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button className="flex-1" onClick={() => void save()} disabled={busy}>
            {busy && <Loader2 className="animate-spin" />} {row ? 'Save changes' : 'Add exercise'}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        <Field data-invalid={(tried && (!nameOk || builtIn)) || undefined}>
          <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
          <Input id={`${id}-name`} value={name} onChange={(e) => setName(e.target.value.slice(0, 60))} placeholder="e.g. Cable kickback" autoComplete="off" />
          {builtIn ? (
            <FieldError className="text-xs">This exercise is already built into the app.</FieldError>
          ) : tried && !nameOk ? (
            <FieldError className="text-xs">Type a name (2 to 60 letters).</FieldError>
          ) : null}
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-muscle`}>Muscle group</FieldLabel>
          <Select value={muscle} onValueChange={setMuscle}>
            <SelectTrigger id={`${id}-muscle`} className="w-full data-[size=default]:h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MUSCLES.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel htmlFor={`${id}-equipment`}>Equipment</FieldLabel>
          <Select value={equipment} onValueChange={setEquipment}>
            <SelectTrigger id={`${id}-equipment`} className="w-full data-[size=default]:h-10">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {EQUIPMENT.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
    </Modal>
  );
}
