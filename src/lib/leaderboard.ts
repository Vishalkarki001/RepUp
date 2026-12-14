'use client';

import { useSyncExternalStore } from 'react';
import { supabase } from './supabase/client';
import { isSupabaseConfigured } from './supabase/env';
import type { CardData } from './shareCard';

/**
 * Weekly leaderboard (workout mode). The database works out the points from
 * the saved workouts (public.leaderboard(): see the leaderboard migration);
 * this file only asks for them, keeps the last answer, and asks again when
 * it's worth it, never on every render.
 */

/** The rules, as the database applies them (shown in "How points work"). */
export const POINTS = { workout: 10, best: 5, bestsPerWeek: 6, bonus: 20, bonusAt: 3, maxJumpPct: 25, bestWeeks: 8 } as const;
/** Most points anyone can get in a week: a workout every day, 6 bests and the bonus (120). */
export const MAX_WEEK_POINTS = 7 * POINTS.workout + POINTS.bestsPerWeek * POINTS.best + POINTS.bonus;

export interface LeaderRow {
  rank: number;
  /** "First L." */
  name: string;
  avatar: string | null;
  points: number;
  workouts: number;
  /** Own bests beaten this week. */
  prs: number;
  me: boolean;
}

/** A day this week (India time) on which the signed-in person finished a workout. */
export interface WeekDay {
  /** YYYY-MM-DD, India time. */
  date: string;
  /** Workouts finished that day (only one a day counts). */
  workouts: number;
  /** counted: +10. fewSets: none of them had 3 ticked working sets. */
  status: 'counted' | 'fewSets';
}

export interface Leaderboard {
  /** Next Monday 00:00 India time. */
  resetsAt: string;
  /** Is the signed-in person on the board? */
  joined: boolean;
  /** People on the board with points this week. */
  total: number;
  /** The signed-in person's own points (live), rank (only if joined) and points to move up. */
  me: { points: number; workouts: number; prs: number; rank: number | null; gap: number | null; days?: WeekDay[] };
  /** Top 50, best first. */
  top: LeaderRow[];
  /** My final place last week (null if I wasn't on the board or had no points). */
  lastWeek?: { rank: number; points: number } | null;
  /** Last week's winner (up to 3 on a tie). */
  lastWinners?: { name: string; avatar: string | null; points: number; me: boolean }[];
}

interface State {
  /** Whose board this is (so another account on the same phone never sees it). */
  owner: string | null;
  data: Leaderboard | null;
  loading: boolean;
  error: boolean;
  fetchedAt: number;
  /** What the local week looked like when fetched (see useLeaderboard). */
  key: string;
}

const EMPTY: State = { owner: null, data: null, loading: false, error: false, fetchedAt: 0, key: '' };
let state: State = EMPTY;
const listeners = new Set<() => void>();
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
};

/** An answer younger than this is shown without asking again (unless the week changed). */
const FRESH_MS = 30_000;
let inflight: Promise<void> | null = null;
let inflightFor = '';
/** Asked for while a request was already on its way: ask again once it is back. */
let again: { owner: string; key: string } | null = null;

/**
 * Ask the database for the board, unless the last answer is for the same
 * person and week and under 30 seconds old. One request at a time; a newer
 * ask that comes in meanwhile (a workout just saved) is never dropped.
 */
export function loadLeaderboard(owner: string, opts: { key?: string; force?: boolean } = {}): Promise<void> {
  if (!isSupabaseConfigured || (typeof navigator !== 'undefined' && !navigator.onLine)) return Promise.resolve();
  if (state.owner !== owner) state = { ...EMPTY, owner };
  const key = opts.key ?? state.key;
  if (inflight) {
    // The answer on its way may be older than what was just saved: ask once more after it.
    if (opts.force || `${owner}|${key}` !== inflightFor) again = { owner, key };
    return inflight;
  }
  if (!opts.force && state.data && key === state.key && Date.now() - state.fetchedAt < FRESH_MS) return Promise.resolve();
  inflightFor = `${owner}|${key}`;
  set({ loading: true });
  inflight = (async () => {
    try {
      const { data, error } = await supabase().rpc('leaderboard');
      if (error || !data) throw error ?? new Error('no data');
      if (state.owner === owner) set({ data: data as Leaderboard, error: false, fetchedAt: Date.now(), key });
    } catch {
      if (state.owner === owner) set({ error: true });
    } finally {
      inflight = null;
      set({ loading: false });
      const next = again;
      again = null;
      if (next) void loadLeaderboard(next.owner, { key: next.key, force: true });
    }
  })();
  return inflight;
}

/** Join or leave the board. False if it couldn't be saved. */
export async function setOnLeaderboard(owner: string, on: boolean): Promise<boolean> {
  const { error } = await supabase().from('profiles').update({ leaderboard: on }).eq('id', owner);
  if (error) return false;
  await loadLeaderboard(owner, { force: true });
  return true;
}

/** The last answer for this person (null until the first one arrives). */
export function useLeaderboard(owner: string | null | undefined): Pick<State, 'data' | 'loading' | 'error'> {
  const s = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => EMPTY,
  );
  return s.owner && s.owner === owner ? s : EMPTY;
}

/** "Rahul S.", "Rahul S. & Priya M.", "Rahul S., Priya M. & Amit K.", or "You" in place of your own name. */
export function winnersLine(winners: { name: string; me: boolean }[]): string {
  const names = winners.map((w) => (w.me ? 'You' : w.name));
  return names.length <= 1 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`;
}

/** The picture to share: your place this week and how your points add up. Your own numbers only. */
export function cardForRank(data: Leaderboard): CardData {
  const { me } = data;
  const monday = new Date(Date.parse(data.resetsAt) - 7 * 86_400_000 + 43_200_000);
  const best = me.prs * POINTS.best;
  return {
    kicker: `Week of ${monday.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' })}`,
    title: 'RepUp leaderboard',
    big: { value: `#${me.rank ?? '–'}`, unit: `of ${data.total}` },
    stats: [
      { value: String(me.points), label: me.points === 1 ? 'point' : 'points' },
      { value: String(me.workouts), label: me.workouts === 1 ? 'workout' : 'workouts' },
      { value: String(me.prs), label: me.prs === 1 ? 'best beaten' : 'bests beaten' },
    ],
    lines: [
      { name: `Workouts (${me.workouts} × ${POINTS.workout})`, value: `+${me.workouts * POINTS.workout}`, best: false },
      ...(best ? [{ name: `Own bests beaten (${me.prs} × ${POINTS.best})`, value: `+${best}`, best: true }] : []),
      ...(me.workouts >= POINTS.bonusAt ? [{ name: `${POINTS.bonusAt}+ workouts bonus`, value: `+${POINTS.bonus}`, best: false }] : []),
    ],
  };
}

/** "2d 5h", "5h 20m", "12m" until the board resets. */
export function timeLeft(resetsAt: string, now: number): string {
  const ms = Math.max(0, Date.parse(resetsAt) - now);
  const m = Math.floor(ms / 60_000);
  const d = Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60);
  if (d) return `${d}d ${h}h`;
  if (h) return `${h}h ${m % 60}m`;
  return `${Math.max(1, m)}m`;
}
