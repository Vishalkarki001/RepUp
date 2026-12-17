/**
 * Leaderboard: the rules shown in the app must be the rules the database
 * applies (supabase/migrations/…_leaderboard.sql, …_leaderboard_live.sql and
 * …_leaderboard_no_best_cap.sql, which is the points function in use now),
 * the reset countdown, the winner line and the share picture.
 * (The scoring itself is tested against Postgres by hand: see the migrations.)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { cardForRank, POINTS, timeLeft, winnersLine, type Leaderboard } from '../src/lib/leaderboard';

const sql = readFileSync(new URL('../supabase/migrations/20261211020000_leaderboard.sql', import.meta.url), 'utf8');
const live = readFileSync(new URL('../supabase/migrations/20261214000000_leaderboard_live.sql', import.meta.url), 'utf8');
/** The latest lb_scores (the one the database runs). */
const scores = readFileSync(new URL('../supabase/migrations/20261217010000_leaderboard_no_best_cap.sql', import.meta.url), 'utf8');

test('the points shown in the app match the database rules', () => {
  assert.match(scores, new RegExp(`workouts \\* ${POINTS.workout} \\+ prs \\* ${POINTS.best} \\+ case when workouts >= ${POINTS.bonusAt} then ${POINTS.bonus} else 0 end`));
  assert.match(scores, new RegExp(`m\\.prev \\* ${1 + POINTS.maxJumpPct / 100}`));
  assert.match(scores, new RegExp(`interval '${POINTS.bestWeeks * 7} days' preceding`));
});

test('bests have no weekly cap, and nothing else in the points function changed', () => {
  assert.match(scores, /create or replace function public\.lb_scores\(p_users uuid\[\], p_from timestamptz, p_to timestamptz\)/);
  assert.match(scores, /coalesce\(bt\.n, 0\)::int as prs/);
  assert.doesNotMatch(scores, /least\(coalesce\(bt\.n/);
  // Same function body as the first version, apart from the cap (and its comment).
  const body = (s: string) =>
    s.slice(s.indexOf('function public.lb_scores'), s.indexOf('revoke execute on function public.lb_scores'))
      .replace(/least\(coalesce\(bt\.n, 0\), 6\)/, 'coalesce(bt.n, 0)')
      .replace(/, no cap on how many/, '');
  assert.equal(body(scores), body(sql));
  assert.match(scores, /revoke execute on function public\.lb_scores\(uuid\[\], timestamptz, timestamptz\) from public, anon, authenticated/);
  assert.equal('bestsPerWeek' in POINTS, false);
});

test('time until the Monday reset', () => {
  const now = Date.parse('2026-12-12T06:30:00Z');
  assert.equal(timeLeft('2026-12-14T18:30:00Z', now), '2d 12h');
  assert.equal(timeLeft('2026-12-12T09:50:00Z', now), '3h 20m');
  assert.equal(timeLeft('2026-12-12T06:42:00Z', now), '12m');
  assert.equal(timeLeft('2026-12-12T06:00:00Z', now), '1m'); // already passed: never 0 or negative
});

test('the day strip uses the same set rules as the points', () => {
  // lb_days (which days counted) must filter workouts and sets exactly like lb_scores.
  for (const rule of [
    "not t.deleted and t.finished_at is not null",
    'and t.finished_at >= t.started_at',
    "and t.started_at <= now() + interval '1 hour'",
    "and jsonb_typeof(t.exercises) = 'array'",
    "s ->> 'done' = 'true' and coalesce(s ->> 'warmup', 'false') <> 'true' as working",
    'working and ex is not null and reps between 1 and 100 and kg between 0 and 1000',
  ]) {
    assert.ok(sql.includes(rule), `points: ${rule}`);
    assert.ok(scores.includes(rule), `points now: ${rule}`);
    assert.ok(live.includes(rule), `days: ${rule}`);
  }
  assert.match(live, /bool_or\(n\.n >= 3\)/);
  assert.match(sql, /where n >= 3/);
});

test('the board updates when a workout is saved, edited or deleted, or someone joins or leaves', () => {
  for (const t of ['after insert on public.workouts', 'after update on public.workouts', 'after delete on public.workouts', 'after update of leaderboard on public.profiles']) {
    assert.ok(live.includes(t), t);
  }
  // a failure while working out points must never stop the save
  assert.equal((live.match(/exception when others then/g) ?? []).length, 2);
  // last week stays open until Monday 12:00 India time
  assert.equal((live.match(/v_from \+ interval '12 hours'/g) ?? []).length, 2);
});

test('only the board itself is callable by signed-in users', () => {
  const helpers = [...live.matchAll(/create (?:or replace )?function public\.(\w+)\(/g)].map((m) => m[1]);
  for (const f of helpers.filter((f) => f !== 'leaderboard')) assert.match(live, new RegExp(`revoke execute on function public\\.${f}\\(.*from public, anon, authenticated`), f);
  assert.match(live, /grant execute on function public\.leaderboard\(\) to authenticated/);
  assert.match(live, /revoke all on public\.leaderboard_scores from anon, authenticated/);
});

test('last week’s winner line', () => {
  assert.equal(winnersLine([]), '');
  assert.equal(winnersLine([{ name: 'Rahul S.', me: false }]), 'Rahul S.');
  assert.equal(winnersLine([{ name: 'Vishal K.', me: true }]), 'You');
  assert.equal(winnersLine([{ name: 'Rahul S.', me: false }, { name: 'Priya M.', me: false }]), 'Rahul S. & Priya M.');
  assert.equal(winnersLine([{ name: 'A B.', me: false }, { name: 'C D.', me: true }, { name: 'E F.', me: false }]), 'A B., You & E F.');
});

const board = (me: Partial<Leaderboard['me']>): Leaderboard => ({
  resetsAt: '2026-12-20T18:30:00+00:00', // Monday 21 Dec, 00:00 India time
  joined: true,
  total: 12,
  me: { points: 0, workouts: 0, prs: 0, rank: null, gap: null, ...me },
  top: [],
});

test('share picture: my place and how my points add up', () => {
  const c = cardForRank(board({ points: 85, workouts: 5, prs: 3, rank: 3 }));
  assert.equal(c.kicker, 'Week of 14 December');
  assert.deepEqual(c.big, { value: '#3', unit: 'of 12' });
  assert.deepEqual(c.stats.map((x) => x.value), ['85', '5', '3']);
  assert.deepEqual(c.lines?.map((l) => l.value), ['+50', '+15', '+20']);
  // the lines always add up to the points
  assert.equal(c.lines!.reduce((n, l) => n + Number(l.value), 0), 85);
});

test('share picture: no bonus or bests lines when there are none', () => {
  const c = cardForRank(board({ points: 20, workouts: 2, prs: 0, rank: 7 }));
  assert.deepEqual(c.lines?.map((l) => l.value), ['+20']);
  assert.deepEqual(c.stats.map((x) => x.label), ['points', 'workouts', 'bests beaten']);
  const one = cardForRank(board({ points: 10, workouts: 1, prs: 1, rank: 1 }));
  assert.deepEqual(one.stats.map((x) => x.label), ['points', 'workout', 'best beaten']);
});
