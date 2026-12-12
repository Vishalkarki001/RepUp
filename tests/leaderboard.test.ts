/**
 * Leaderboard: the rules shown in the app must be the rules the database
 * applies (supabase/migrations/…_leaderboard.sql), and the reset countdown.
 * (The scoring itself is tested against Postgres by hand: see the migration.)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { MAX_WEEK_POINTS, POINTS, timeLeft } from '../src/lib/leaderboard';

const sql = readFileSync(new URL('../supabase/migrations/20261211020000_leaderboard.sql', import.meta.url), 'utf8');

test('the points shown in the app match the database rules', () => {
  assert.match(sql, new RegExp(`workouts \\* ${POINTS.workout} \\+ prs \\* ${POINTS.best} \\+ case when workouts >= ${POINTS.bonusAt} then ${POINTS.bonus} else 0 end`));
  assert.match(sql, new RegExp(`least\\(coalesce\\(bt\\.n, 0\\), ${POINTS.bestsPerWeek}\\)`));
  assert.match(sql, new RegExp(`m\\.prev \\* ${1 + POINTS.maxJumpPct / 100}`));
  assert.match(sql, new RegExp(`interval '${POINTS.bestWeeks * 7} days' preceding`));
});

test('most points in a week is 120', () => {
  assert.equal(MAX_WEEK_POINTS, 120);
  assert.match(sql, /Most a week: 7 × 10 \+ 6 × 5 \+ 20 = 120/);
});

test('time until the Monday reset', () => {
  const now = Date.parse('2026-12-12T06:30:00Z');
  assert.equal(timeLeft('2026-12-14T18:30:00Z', now), '2d 12h');
  assert.equal(timeLeft('2026-12-12T09:50:00Z', now), '3h 20m');
  assert.equal(timeLeft('2026-12-12T06:42:00Z', now), '12m');
  assert.equal(timeLeft('2026-12-12T06:00:00Z', now), '1m'); // already passed: never 0 or negative
});
