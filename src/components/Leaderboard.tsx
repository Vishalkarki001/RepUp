'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronRight, Loader2, Share2, Trophy } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useAccount } from '@/lib/account';
import { openTab } from '@/lib/nav';
import { cardForRank, loadLeaderboard, MAX_WEEK_POINTS, POINTS, setOnLeaderboard, timeLeft, useLeaderboard, winnersLine, type Leaderboard, type LeaderRow } from '@/lib/leaderboard';
import { shareCard } from '@/lib/shareCard';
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
 * when it opens, and again right after a workout change has reached the
 * server (finished, edited, deleted); otherwise at most every 30 seconds.
 */
function useLeaderboardRefresh(owner: string | null) {
  const { workouts } = useAppState();
  const sync = useSyncStatus();
  const now = useNow(60_000);

  // This week's finished workouts as they are on the phone, down to which sets
  // are ticked: when this changes (finished, edited, deleted) and is saved, the
  // board is asked again.
  const weekStart = startOfWeek(now);
  const key = workouts
    .filter((w) => w.finishedAt && w.startedAt >= weekStart - 8 * 86_400_000) // last week too: it stays open on Monday morning
    .map((w) => `${w.id}:${w.startedAt}:${w.finishedAt}:${w.exercises.map((e) => `${e.exerciseId}/${e.sets.map((x) => `${x.done ? 1 : 0}${x.warmup ? 'w' : ''}${x.weight ?? ''}x${x.reps ?? ''}`).join('.')}`).join('|')}`)
    .join(',');

  useEffect(() => {
    if (!owner) return;
    // Wait while a change is on its way to the server, so the answer includes it.
    // Offline or a failing sync: show what the server has (the note says what's not saved yet).
    if (sync.state === 'syncing' || (sync.state === 'idle' && hasUnsyncedChanges())) return;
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
  const { active } = useAppState();
  const owner = account?.id ?? null;
  const { data, loading, error } = useLeaderboard(owner);
  const now = useNow(60_000);
  const [saving, setSaving] = useState(false);
  const sync = useSyncStatus();
  const [sharing, setSharing] = useState(false);
  useLeaderboardRefresh(owner);

  // While the board is on screen: ask every 30 seconds, and at once when the app
  // comes back to the front or the internet comes back. Never in the background.
  useEffect(() => {
    if (!owner) return;
    const visible = () => document.visibilityState === 'visible';
    const timer = setInterval(() => visible() && void loadLeaderboard(owner, { force: true }), 30_000);
    const back = () => visible() && void loadLeaderboard(owner);
    document.addEventListener('visibilitychange', back);
    window.addEventListener('online', back);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', back);
      window.removeEventListener('online', back);
    };
  }, [owner]);

  const share = async () => {
    if (!data) return;
    setSharing(true);
    try {
      await shareCard(cardForRank(data), 'repup-leaderboard.png');
    } catch {
      toast.error('Couldn’t make the picture. Please try again.');
    } finally {
      setSharing(false);
    }
  };
  // A finished workout this phone hasn't saved to the account yet (offline, or saving failed).
  const unsaved = (sync.state === 'offline' || sync.state === 'error') && hasUnsyncedChanges();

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
            <YouPanel data={data} saving={saving} onJoin={() => void join(true)} now={now} inWorkout={!!active} unsaved={unsaved} sharing={sharing} onShare={() => void share()} />
          </div>
          {!!data.lastWinners?.length && (
            <p className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-sm">
              <span aria-hidden>🏆</span>
              <span className="min-w-0">
                Last week’s winner{data.lastWinners.length > 1 ? 's' : ''}: <b className="font-semibold">{winnersLine(data.lastWinners)}</b>
                <span className="text-muted-foreground"> · {plural(data.lastWinners[0].points, 'pt')}</span>
              </span>
            </p>
          )}
          {data.top.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-center">
              <span className="text-4xl">🏁</span>
              <p className="font-semibold">No one on the board yet this week</p>
              <p className="text-sm text-muted-foreground">Finish a workout and be the first 💪</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <ol className="flex flex-col gap-1" aria-label="This week’s ranking">
                {data.top.map((r) => (
                  <Row key={`${r.rank}-${r.name}-${r.me}`} row={r} />
                ))}
              </ol>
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

/** One person: rank (a medal for the top 3), photo, name, what they did, points. */
function Row({ row }: { row: LeaderRow }) {
  const medal = row.rank <= 3 ? MEDALS[row.rank - 1] : null;
  return (
    <li className={cn('flex items-center gap-2.5 rounded-lg border px-2.5 py-1.5', row.me ? 'border-primary/50 bg-accent/50' : medal && 'bg-muted/40')}>
      <span className={cn('w-6 shrink-0 text-center tabular', medal ? 'text-lg leading-none' : 'text-sm font-semibold text-muted-foreground')} aria-label={`Rank ${row.rank}`}>
        {medal ?? row.rank}
      </span>
      <Person name={row.name} avatar={row.avatar} className="size-7" />
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-sm font-medium">{row.me ? 'You' : row.name}</span>
        <span className="block truncate text-[11px] text-muted-foreground">
          {plural(row.workouts, 'workout')}
          {row.prs > 0 && ` · ${plural(row.prs, 'best')}`}
        </span>
      </span>
      <span className="shrink-0 text-sm font-semibold tabular">
        {row.points} <span className="text-xs font-normal text-muted-foreground">pts</span>
      </span>
    </li>
  );
}

const DAY_MS = 86_400_000;
const LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
/** YYYY-MM-DD in India time (the board's week runs Monday to Sunday there). */
const istDate = (ms: number) => new Date(ms).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });

/** Monday to Sunday: which days got their +10, and why a day didn't. */
function WeekStrip({ data, now, inWorkout, unsaved }: { data: Leaderboard; now: number; inWorkout: boolean; unsaved: boolean }) {
  const monday = Date.parse(data.resetsAt) - 7 * DAY_MS;
  const today = istDate(now);
  const byDate = new Map((data.me.days ?? []).map((d) => [d.date, d]));
  const week = LETTERS.map((letter, i) => {
    const date = istDate(monday + i * DAY_MS + DAY_MS / 2);
    return { letter, name: WEEKDAYS[i], date, day: byDate.get(date), isToday: date === today, future: date > today };
  });
  const notes = [
    ...week.filter((d) => d.day?.status === 'fewSets').map((d) => `${d.name} didn’t count: under 3 ticked sets.`),
    ...week.filter((d) => d.day && d.day.workouts > 1).map((d) => `${d.name}: ${d.day!.workouts} workouts, one a day counts.`),
    inWorkout && !week.find((d) => d.isToday)?.day ? 'Finish your workout to get today’s +10.' : null,
    unsaved ? 'A workout on this phone isn’t saved to your account yet. It counts once it’s saved.' : null,
  ].filter(Boolean);
  return (
    <div className="flex flex-col gap-1.5">
      <ol className="grid grid-cols-7 gap-1" aria-label="Your workouts this week">
        {week.map((d) => {
          const counted = d.day?.status === 'counted';
          const few = d.day?.status === 'fewSets';
          return (
            <li key={d.date} className="flex flex-col items-center gap-1" aria-label={`${d.name}: ${counted ? 'counted' : few ? 'did not count' : d.future ? 'still to come' : 'no workout'}`}>
              <span className={cn('text-[11px] font-medium', d.isToday ? 'text-brand' : 'text-muted-foreground')}>{d.letter}</span>
              <span
                className={cn(
                  'grid size-7 place-items-center rounded-full text-xs font-semibold',
                  counted
                    ? 'bg-primary text-primary-foreground'
                    : few
                      ? 'border border-dashed border-muted-foreground/60 text-muted-foreground'
                      : d.future
                        ? 'bg-muted/40'
                        : 'bg-muted',
                  d.isToday && !counted && 'ring-2 ring-primary/60',
                )}
              >
                {counted ? <Check className="size-3.5" strokeWidth={3} /> : few ? '!' : ''}
              </span>
            </li>
          );
        })}
      </ol>
      {notes.map((n) => (
        <p key={n} className="text-xs text-muted-foreground">
          {n}
        </p>
      ))}
    </div>
  );
}

/** Your rank, how your points add up, the week so far, or how to join. */
function YouPanel({
  data,
  saving,
  onJoin,
  now,
  inWorkout,
  unsaved,
  sharing,
  onShare,
}: {
  data: Leaderboard;
  saving: boolean;
  onJoin: () => void;
  now: number;
  inWorkout: boolean;
  unsaved: boolean;
  sharing: boolean;
  onShare: () => void;
}) {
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
          {data.lastWeek && (
            <p className="text-xs text-muted-foreground">
              Last week: <span className="font-medium text-foreground">#{data.lastWeek.rank} · {plural(data.lastWeek.points, 'pt')}</span>
            </p>
          )}
        </div>
        {data.joined && me.rank && (
          <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
            {me.gap ? `${plural(me.gap, 'pt')} to move up` : 'Top spot 🔥'}
          </span>
        )}
      </div>
      <WeekStrip data={data} now={now} inWorkout={inWorkout} unsaved={unsaved} />
      {data.joined && me.rank && (
        <Button variant="outline" size="sm" className="w-full" onClick={onShare} disabled={sharing}>
          {sharing ? <Loader2 className="animate-spin" /> : <Share2 />} Share my rank
        </Button>
      )}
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
