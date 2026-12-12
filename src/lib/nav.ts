'use client';

/** The app's screens (one per tab; some, like Exercises, open from the account menu). */
export type Tab = 'today' | 'history' | 'progress' | 'leaderboard' | 'library' | 'run' | 'runs' | 'run-progress' | 'food' | 'food-progress' | 'food-calc';

const listeners = new Set<(tab: Tab) => void>();

/** Open a screen from anywhere (account menu, a card). The app shell listens. */
export function openTab(tab: Tab) {
  listeners.forEach((l) => l(tab));
}

/** For the app shell: called whenever something asks to open a screen. */
export function onOpenTab(listener: (tab: Tab) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
