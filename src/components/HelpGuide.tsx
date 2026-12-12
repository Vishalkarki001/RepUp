'use client';

import type { ReactNode } from 'react';
import {
  Calculator,
  CalendarDays,
  ChartLine,
  Check,
  CircleQuestionMark,
  CloudCheck,
  Download,
  Flag,
  Lock,
  MapPin,
  Pencil,
  Play,
  ScanBarcode,
  Search,
  Share,
  Shuffle,
  Utensils,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { promptInstall, useInstall } from '@/lib/install';
import { useAppState } from '@/lib/store';
import type { AppMode } from '@/lib/types';
import { Modal } from './Modal';

const STEPS: { icon: ReactNode; title: string; body: ReactNode }[] = [
  {
    icon: <CalendarDays />,
    title: 'Plan your week',
    body: (
      <>
        On <b>Workout</b>, tap a day, then <b>Edit</b>. Add the exercises you do that day and how many sets × reps. You do this
        once; every week the same day shows the same plan.
      </>
    ),
  },
  {
    icon: <Play />,
    title: 'Start your workout',
    body: (
      <>
        At the gym, tap <b>Start workout</b>. No plan today? Tap <b>Start your workout</b> and add exercises as you go, or{' '}
        tap <b>Load last …&apos;s workout</b> to repeat what you did on that weekday before.
      </>
    ),
  },
  {
    icon: <Check />,
    title: 'Type kg and reps, then tick ✓',
    body: (
      <>
        Under each exercise you see <b>Last time</b>: what you lifted the last time. The tip below it tells you what to aim for
        today. Tap <b>Fill</b> to copy it in, change anything, then tick ✓ after each set.
      </>
    ),
  },
  {
    icon: <Flag />,
    title: 'Finish',
    body: (
      <>
        Tap <b>Finish</b> when you are done. The workout is saved, and next time this exercise comes up you will see today&apos;s
        numbers as &ldquo;Last time&rdquo;. That is how you keep getting stronger.
      </>
    ),
  },
  {
    icon: <ChartLine />,
    title: 'See your progress',
    body: (
      <>
        <b>Progress</b> shows a chart for each exercise and your body weight. <b>History</b> lists every workout by date.
      </>
    ),
  },
  {
    icon: <Pencil />,
    title: 'Fix a mistake',
    body: (
      <>
        Wrong number? Open the workout in <b>History</b> and edit it. Wrong exercise name? Open <b>Exercises</b> from your profile menu, tap it, then{' '}
        <b>Rename or delete</b>.
      </>
    ),
  },
  {
    icon: <CloudCheck />,
    title: 'Saving is automatic',
    body: (
      <>
        <b>Saved</b> at the top means it is in your account, so it shows on your phone and laptop. No internet at the gym? Keep
        going; it saves when you are back online.
      </>
    ),
  },
];

const SWITCH = {
  icon: <Shuffle />,
  title: 'Gym, running or food',
  body: (
    <>
      Tap your photo (or your name in the sidebar) and pick <b>Workout mode</b>, <b>Running mode</b> or <b>Food mode</b>. Same
      account, everything saved.
    </>
  ),
};

const RUN_STEPS: typeof STEPS = [
  {
    icon: <Play />,
    title: 'Start a run or walk',
    body: (
      <>
        Pick <b>Run</b> or <b>Walk</b> and tap <b>Start</b>. Allow location when asked. Keep the screen on and RepUp open while you
        go: phone in your hand or an armband.
      </>
    ),
  },
  {
    icon: <Lock />,
    title: 'Pause, lock, finish',
    body: (
      <>
        <b>Pause</b> at a signal, <b>lock</b> so sweaty touches do nothing, then <b>Finish</b>. You hear your time at every km.
      </>
    ),
  },
  {
    icon: <MapPin />,
    title: 'See your run',
    body: (
      <>
        Distance, pace, splits for every km and your route on a map. <b>PDF</b> saves it to share. Treadmill? Use{' '}
        <b>Add a run by hand</b>.
      </>
    ),
  },
  SWITCH,
];

const FOOD_STEPS: typeof STEPS = [
  {
    icon: <Calculator />,
    title: 'Set your daily target',
    body: (
      <>
        Open <b>Calories</b>, fill in age, height and weight, and tap <b>Use this</b> on lose fat, stay the same or build muscle.
      </>
    ),
  },
  {
    icon: <Search />,
    title: 'Add what you eat',
    body: (
      <>
        Under Breakfast, Lunch, Dinner or Snacks tap <b>Add food</b> and search: roti, dal, paneer, banana… Hindi names work too.
      </>
    ),
  },
  {
    icon: <Utensils />,
    title: 'Pick how much',
    body: (
      <>
        Choose katori, roti or piece, or tap <b>grams</b> and type the weight (for example 300). Calories, protein, carbs and fat
        change as you type. For home food you can set the oil: less, normal or extra.
      </>
    ),
  },
  {
    icon: <ScanBarcode />,
    title: 'Packets: scan the barcode',
    body: (
      <>
        Tap the barcode icon in the search box. Not found? <b>Add from label</b>: copy the numbers from the pack once, and everyone
        can find it after that.
      </>
    ),
  },
  {
    icon: <ChartLine />,
    title: 'Check your day',
    body: (
      <>
        The top card shows calories eaten and left: tap it for every nutrient (fibre, iron, vitamins…). <b>Progress</b> shows your
        week, your streak and your weight. <b>Download PDF</b> saves the day.
      </>
    ),
  },
  SWITCH,
];

const GUIDE: Record<AppMode, { description: string; steps: typeof STEPS }> = {
  workout: { description: "Record sets × kg × reps, then beat last time. That's it.", steps: [...STEPS, SWITCH] },
  running: { description: 'Track runs and walks with GPS: distance, pace and your route.', steps: RUN_STEPS },
  food: { description: 'Log what you eat and see calories and protein against your target.', steps: FOOD_STEPS },
};

function InstallStep() {
  const { installed, canPrompt, ios } = useInstall();
  if (installed) return null;

  return (
    <li className="flex gap-3 rounded-xl border border-primary/30 bg-primary/5 p-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground [&_svg]:size-4">
        <Download />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="text-sm font-semibold">Put RepUp on your home screen</p>
        {canPrompt ? (
          <>
            <p className="text-sm text-muted-foreground">Opens like a normal app, full screen, even without internet.</p>
            <Button
              className="h-10 w-full sm:w-auto"
              onClick={async () => {
                if (await promptInstall()) toast.success('RepUp is on your home screen');
              }}
            >
              <Download /> Install app
            </Button>
          </>
        ) : ios ? (
          <ol className="flex flex-col gap-1 text-sm text-muted-foreground">
            <li>
              1. Open this page in <b className="text-foreground">Safari</b>.
            </li>
            <li>
              2. Tap <b className="text-foreground">Share</b> <Share className="inline size-4 align-text-bottom" aria-label="Share icon" />{' '}
              at the bottom.
            </li>
            <li>
              3. Scroll down and tap <b className="text-foreground">Add to Home Screen</b>, then <b className="text-foreground">Add</b>.
            </li>
          </ol>
        ) : (
          <p className="text-sm text-muted-foreground">
            In Chrome, tap the menu <b className="text-foreground">⋮</b> at the top right, then{' '}
            <b className="text-foreground">Install app</b> (or <b className="text-foreground">Add to Home screen</b>). Opened RepUp
            from WhatsApp or Instagram? Open it in Chrome first.
          </p>
        )}
      </div>
    </li>
  );
}

/** "How to use RepUp": short numbered steps, plus the install button. */
export function HelpGuide({ onClose }: { onClose: () => void }) {
  const { settings } = useAppState();
  const guide = GUIDE[settings.mode] ?? GUIDE.workout;
  return (
    <Modal
      title="How to use RepUp"
      description={guide.description}
      onClose={onClose}
      footer={
        <Button className="h-10 w-full" onClick={onClose}>
          Got it
        </Button>
      }
    >
      <ol className="flex flex-col gap-3">
        <InstallStep />
        {guide.steps.map((s, i) => (
          <li key={s.title} className="flex gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold tabular">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <p className="flex items-center gap-1.5 text-sm font-semibold [&_svg]:size-4 [&_svg]:text-muted-foreground">
                {s.icon}
                {s.title}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground [&_b]:font-medium [&_b]:text-foreground">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
        <CircleQuestionMark className="size-3.5" /> You can open this guide any time from the <b className="font-medium">?</b> button.
      </p>
    </Modal>
  );
}
