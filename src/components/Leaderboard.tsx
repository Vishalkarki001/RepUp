'use client';

import { useEffect, useState } from 'react';
import { ChevronRight, Loader2, Trophy } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useAccount } from '@/lib/account';
import { openTab } from '@/lib/nav';
import { loadLeaderboard, MAX_WEEK_POINTS, POINTS, setOnLeaderboard, timeLeft, useLeaderboard, type Leaderboard, type LeaderRow } from '@/lib/leaderboard';
import { useAppState } from '@/lib/store';
import { hasUnsyncedChanges, useSyncStatus } from '@/lib/sync';
import { cn, startOfWeek, useNow } from '@/lib/utils';
import { ScreenHeader } from './ScreenHeader';

const MEDALS = ['🥇', '🥈', '🥉'];

function Person({ name, avatar, className }: { name: string; avatar: string | null; className?: string }) {
  return (
    <Avatar className={cn('size-9', className)}>
      {avatar && <AvatarImage src={avatar} alt="" className="object-cover" referrerPolicy="no-referrer" />}
      <AvatarFallback className="bg-accent font-semibold text-accent-foreground">{name.trim().slice(0, 1).toUpperCase() || '?'}</AvatarFallback>
    </Avatar>
  );
}

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/**
 * Keeps the board fresh while a leaderboard screen or card is showing: asks
 * when it opens, and again right after a newly finished workout has reached
 * the server; at most once a minute otherwise.
 */
function useLeaderboardRefresh(owner: string | null) {
  const { workouts } = useAppState();
  const sync = useSyncStatus();
  const now = useNow(60_000);

  // This week's finished workouts as they are on the phone: when this changes
  // (a workout finished, edited or deleted) and is saved, the board is asked again.
  const weekStart = startOfWeek(now);
  const key = workouts
    .filter((w) => w.finishedAt && w.startedAt >= weekStart - 86_400_000) // a day early: covers time zones
    .map((w) => `${w.id}:${w.finishedAt}:${w.exercises.length}`)
    .join(',');

  useEffect(() => {
    if (!owner || sync.state === 'syncing' || hasUnsyncedChanges()) return; // wait until it's saved
    void loadLeaderboard(owner, { key });
  }, [owner, key, sync.state, sync.lastSyncedAt]);
}

/** "This week" card on the workout screen: your rank and points, tap for the Leaderboard screen. */
export function LeaderboardCard() {
  const account = useAccount();
  const owner = account?.id ?? null;
  const { data, error } = useLeaderboard(owner);
  useLeaderboardRefresh(owner);

  if (!owner) return null;

  const me = data?.me;
  const ranked = data?.joined && me?.rank;
  return (
    <button
      type="button"
      onClick={() => openTab('leaderboard')}
      className="flex w-full items-center gap-3 rounded-lg border bg-card px-3.5 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
        <Trophy className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">Leaderboard</span>
        <span className="block truncate text-xs text-muted-foreground">
          {!data
            ? error
              ? 'This week’s ranking'
              : 'Loading…'
            : ranked
              ? me.gap
                ? `${plural(me.gap, 'point')} to move up`
                : 'You’re on top this week 🔥'
              : data.joined
                ? 'Do a workout to get on the board'
                : 'See who’s putting in the work'}
        </span>
      </span>
      {me && (
        <span className="shrink-0 text-right tabular">
          {ranked && <span className="block text-lg leading-tight font-semibold">#{me.rank}</span>}
          <span className={cn('block leading-tight', ranked ? 'text-xs text-muted-foreground' : 'text-sm font-semibold')}>{plural(me.points, 'pt')}</span>
        </span>
      )}
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
    </button>
  );
}

/** The Leaderboard tab: your spot (or Join), the top 50 this week, and how points work. */
export function LeaderboardScreen() {
  const account = useAccount();
  const owner = account?.id ?? null;
  const { data, loading, error } = useLeaderboard(owner);
  const now = useNow(60_000);
  const [saving, setSaving] = useState(false);
  useLeaderboardRefresh(owner);

  const join = async (on: boolean) => {
    if (!owner) return;
    if (!navigator.onLine) return void toast.error('You’re offline. Try again when you’re back online.');
    setSaving(true);
    const ok = await setOnLeaderboard(owner, on);
    setSaving(false);
    if (!ok) toast.error('Couldn’t save that. Please try again.');
    else toast.success(on ? 'You’re on the leaderboard 💪' : 'You’re hidden from the leaderboard');
  };

  const offline = typeof navigator !== 'undefined' && !navigator.onLine;
  return (
    <div className="flex flex-col gap-5">
      <ScreenHeader eyebrow={data ? `This week · resets in ${timeLeft(data.resetsAt, now)}` : 'This week'} title="Leaderboard" />

      {!owner ? (
        <p className="py-10 text-center text-sm text-muted-foreground">Sign in to see this week’s leaderboard.</p>
      ) : !data ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center text-sm text-muted-foreground">
          {offline || (error && !loading) ? (
            <>
              <p>{offline ? 'You’re offline. The leaderboard needs the internet.' : 'Couldn’t load the leaderboard.'}</p>
              <Button variant="outline" size="sm" onClick={() => void loadLeaderboard(owner, { force: true })}>
                Try again
              </Button>
            </>
          ) : (
            <Loader2 className="size-5 animate-spin" aria-label="Loading the leaderboard" />
          )}
        </div>
      ) : (
        <>
          <div className="rounded-lg border bg-card px-3.5 py-3">
            <YouPanel data={data} saving={saving} onJoin={() => void join(true)} />
          </div>
          {data.top.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <span className="text-4xl">🏁</span>
              <p className="font-semibold">No one on the board yet this week</p>
              <p className="text-sm text-muted-foreground">Finish a workout and be the first 💪</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <Podium rows={data.top.slice(0, 3)} />
              {data.top.length > 3 && (
                <ol className="flex flex-col gap-1.5">
                  {data.top.slice(3).map((r) => (
                    <Row key={`${r.rank}-${r.name}-${r.me}`} row={r} />
                  ))}
                </ol>
              )}
              {data.total > data.top.length && <p className="text-center text-xs text-muted-foreground">Top {data.top.length} of {data.total} shown</p>}
            </div>
          )}
          <HowPoints />
          {data.joined && (
            <div className="flex items-center justify-between gap-3 rounded-lg border px-3.5 py-3">
              <div className="min-w-0">
                <p className="text-sm font-medium">Show me on the leaderboard</p>
                <p className="text-xs text-muted-foreground">Others see your first name, last initial, photo and points only.</p>
              </div>
              <Switch checked disabled={saving} onCheckedChange={(on) => void join(on)} aria-label="Show me on the leaderboard" />
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** Top 3: #1 in the middle and raised, #2 left, #3 right. */
function Podium({ rows }: { rows: LeaderRow[] }) {
  const order = [rows[1], rows[0], rows[2]];
  return (
    <div className="grid grid-cols-3 items-end gap-2 pt-2">
      {order.map((r, i) =>
        r ? (
          <div key={`${r.rank}-${r.name}`} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
            <div className="relative">
              <Person name={r.name} avatar={r.avatar} className={cn(i === 1 ? 'size-16' : 'size-12', r.me && 'ring-2 ring-primary ring-offset-2 ring-offset-background')} />
              <span className="absolute -right-1.5 -bottom-1 text-xl leading-none" aria-hidden>
                {MEDALS[Math.min(r.rank, 3) - 1]}
              </span>
            </div>
            <p className="w-full truncate text-sm font-medium">{r.me ? 'You' : r.name}</p>
            <div
              className={cn(
                'flex w-full flex-col items-center justify-center rounded-t-lg border border-b-0 bg-accent/60',
                i === 1 ? 'h-20' : i === 0 ? 'h-14' : 'h-11',
              )}
            >
              <span className="text-lg leading-tight font-semibold tabular">{r.points}</span>
              <span className="text-[11px] text-muted-foreground">pts</span>
            </div>
          </div>
        ) : (
          <div key={`empty-${i}`} />
        ),
      )}
    </div>
  );
}

function Row({ row }: { row: LeaderRow }) {
  return (
    <li className={cn('flex items-center gap-3 rounded-lg border px-3 py-2.5', row.me && 'border-primary/50 bg-accent/50')}>
      <span className="w-7 shrink-0 text-center text-sm font-semibold text-muted-foreground tabular">{row.rank}</span>
      <Person name={row.name} avatar={row.avatar} className="size-8" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{row.me ? 'You' : row.name}</span>
        <span className="block text-xs text-muted-foreground">
          {plural(row.workouts, 'workout')}
          {row.prs > 0 && ` · ${plural(row.prs, 'best')} beaten`}
        </span>
      </span>
      <span className="shrink-0 text-base font-semibold tabular">{row.points}</span>
    </li>
  );
}

/** Pinned at the bottom: your rank, how your points add up, or how to join. */
function YouPanel({ data, saving, onJoin }: { data: Leaderboard; saving: boolean; onJoin: () => void }) {
  const { me } = data;
  const parts = [
    `${plural(me.workouts, 'workout')} × ${POINTS.workout}`,
    me.prs > 0 && `${plural(me.prs, 'best')} × ${POINTS.best}`,
    me.workouts >= POINTS.bonusAt && `+${POINTS.bonus} bonus`,
  ].filter(Boolean);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {data.joined && me.rank ? `#${me.rank} · ` : ''}You · {plural(me.points, 'pt')}
          </p>
          <p className="text-xs text-muted-foreground">{me.points > 0 ? parts.join(' · ') : 'Finish a workout this week to get points'}</p>
        </div>
        {data.joined && me.rank && (
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            {me.gap ? `${plural(me.gap, 'pt')} to move up` : 'Top spot 🔥'}
          </span>
        )}
      </div>
      {!data.joined && (
        <>
          <Button className="w-full" onClick={onJoin} disabled={saving}>
            {saving ? <Loader2 className="animate-spin" /> : <Trophy />} Show me on the leaderboard
          </Button>
          <p className="text-center text-[11px] text-muted-foreground">Others see your first name, last initial, photo and points. Never your weights.</p>
        </>
      )}
    </div>
  );
}

function HowPoints() {
  return (
    <section className="flex flex-col gap-2 rounded-lg border bg-muted/40 px-3.5 py-3">
      <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">How points work</h3>
      <ul className="flex flex-col gap-1.5 text-sm">
        <li className="flex justify-between gap-3">
          <span>🏋️ Workout done (3+ sets, one a day)</span>
          <b className="shrink-0 tabular">+{POINTS.workout}</b>
        </li>
        <li className="flex justify-between gap-3">
          <span>📈 Beat your own best on an exercise</span>
          <b className="shrink-0 tabular">+{POINTS.best}</b>
        </li>
        <li className="flex justify-between gap-3">
          <span>🔥 {POINTS.bonusAt}+ workouts this week</span>
          <b className="shrink-0 tabular">+{POINTS.bonus}</b>
        </li>
      </ul>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Same rules for everyone: points come from effort and your own progress, not how much you lift. “Best” means better than your last{' '}
        {POINTS.bestWeeks} weeks, up to {POINTS.bestsPerWeek} a week; jumps over {POINTS.maxJumpPct}% don’t count. Most you can get in a week: {MAX_WEEK_POINTS}. Resets every Monday.
      </p>
    </section>
  );
}
