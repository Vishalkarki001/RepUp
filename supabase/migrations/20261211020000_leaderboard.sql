-- =====================================================================
-- RepUp — weekly leaderboard (workout mode)
--  - Ranked on effort and progress, never on how much someone lifts: the
--    same rules for a beginner and a pro. Resets every Monday 00:00 India time.
--  - Points, worked out here from the saved workouts (the app never sends points):
--      +10  each workout: finished, at least 3 working sets, one per day
--      +5   beating your own best on an exercise (best estimated 1-rep max,
--           or most reps without weight, vs your previous 8 weeks). Each
--           exercise once a week, at most 6 a week (30 points). A jump of more
--           than 25% in one go doesn't count (a typo, a kg/lb switch, or not real).
--      +20  3 or more workouts in the week
--    Most a week: 7 × 10 + 6 × 5 + 20 = 120.
--  - Opt-in (profiles.leaderboard): only those who turned it on are listed, as
--    "First L.", photo and points. Never weights, food or body weight.
--  - Everyone's points are worked out in the background every 5 minutes
--    (pg_cron → leaderboard_cache), so opening the board never waits on it;
--    the caller's own points are always live.
-- =====================================================================

alter table public.profiles add column if not exists leaderboard boolean not null default false;
grant update (leaderboard) on public.profiles to authenticated;
create index if not exists profiles_leaderboard_idx on public.profiles (id) where leaderboard;

create table public.leaderboard_cache (
  week_start  date primary key,
  computed_at timestamptz not null,
  rows        jsonb not null
);
alter table public.leaderboard_cache enable row level security;
revoke all on public.leaderboard_cache from anon, authenticated;

-- Points for these people in [p_from, p_to). Also reads the 8 weeks before
-- p_from, for each person's earlier best on every exercise. One pass, no loops.
create function public.lb_scores(p_users uuid[], p_from timestamptz, p_to timestamptz)
returns table (user_id uuid, points int, workouts int, prs int)
language sql stable security definer set search_path = '' as $$
with wk as (
  select t.user_id, t.id, t.started_at, t.exercises
  from public.workouts t
  where t.user_id = any (p_users) and not t.deleted and t.finished_at is not null
    and t.finished_at >= t.started_at
    and t.started_at >= p_from - interval '56 days' and t.started_at < p_to
    and t.started_at <= now() + interval '1 hour' -- nothing dated in the future (a wrong phone clock gets an hour)
    and jsonb_typeof(t.exercises) = 'array'
),
raw as (
  select wk.user_id, wk.id as wid, wk.started_at, e ->> 'exerciseId' as ex,
         case when jsonb_typeof(s -> 'weight') = 'number' then (s ->> 'weight')::numeric else 0 end as kg,
         case when jsonb_typeof(s -> 'reps') = 'number' then (s ->> 'reps')::numeric end as reps,
         s ->> 'done' = 'true' and coalesce(s ->> 'warmup', 'false') <> 'true' as working
  from wk
  cross join lateral jsonb_array_elements(wk.exercises) e
  cross join lateral jsonb_array_elements(
    case when jsonb_typeof(e) = 'object' and jsonb_typeof(e -> 'sets') = 'array' then e -> 'sets' else '[]'::jsonb end) s
  where jsonb_typeof(s) = 'object'
),
-- Each exercise in each workout: its working sets (done, not warm-up, believable
-- numbers) and its best: estimated 1-rep max with weight, else most reps.
per_ex as (
  select user_id, wid, started_at, ex, bool_or(kg > 0) as loaded, count(*) as n,
         max(case when kg > 0 then kg * (1 + least(reps, 30) / 30.0) end) as e1rm,
         max(reps) as max_reps
  from raw
  where working and ex is not null and reps between 1 and 100 and kg between 0 and 1000
  group by user_id, wid, started_at, ex
),
metric as (
  select user_id, wid, started_at, ex,
         case when loaded then e1rm else max_reps end as m,
         max(case when loaded then e1rm else max_reps end) over (
           partition by user_id, ex, loaded order by started_at
           range between interval '56 days' preceding and interval '1 microsecond' preceding
         ) as prev
  from per_ex
),
-- Workouts that count: in the week, 3+ working sets, the first one of each day (India time).
sets_per_workout as (
  select user_id, wid, min(started_at) as started_at, sum(n) as n
  from per_ex where started_at >= p_from group by user_id, wid
),
valid as (
  select distinct on (user_id, (started_at at time zone 'Asia/Kolkata')::date) user_id, wid
  from sets_per_workout
  where n >= 3
  order by user_id, (started_at at time zone 'Asia/Kolkata')::date, started_at, wid
),
beat as ( -- your own best beaten, by at most 25%; each exercise once a week
  select distinct on (m.user_id, m.ex) m.user_id, m.ex, m.started_at
  from metric m join valid v on v.wid = m.wid and v.user_id = m.user_id
  where m.started_at >= p_from and m.prev is not null and m.m > m.prev and m.m <= m.prev * 1.25
  order by m.user_id, m.ex, m.started_at
),
counts as (
  select u.id as user_id,
         coalesce(vw.n, 0)::int as workouts,
         least(coalesce(bt.n, 0), 6)::int as prs
  from unnest(p_users) as u(id)
  left join (select user_id, count(*) as n from valid group by user_id) vw on vw.user_id = u.id
  left join (select user_id, count(*) as n from beat group by user_id) bt on bt.user_id = u.id
)
select user_id, workouts * 10 + prs * 5 + case when workouts >= 3 then 20 else 0 end, workouts, prs from counts
$$;
revoke execute on function public.lb_scores(uuid[], timestamptz, timestamptz) from public, anon, authenticated;

-- "First L." from a full name, for the leaderboard.
create function public.lb_name(p_full text) returns text
language sql immutable set search_path = '' as $$
  select case
    when coalesce(btrim(p_full), '') = '' then 'RepUp member'
    when position(' ' in btrim(p_full)) = 0 then upper(left(btrim(p_full), 1)) || substr(left(btrim(p_full), 20), 2)
    else upper(left(split_part(btrim(p_full), ' ', 1), 1)) || substr(left(split_part(btrim(p_full), ' ', 1), 20), 2) || ' '
         || upper(left(regexp_replace(btrim(p_full), '^.*\s', ''), 1)) || '.'
  end
$$;
revoke execute on function public.lb_name(text) from public, anon, authenticated;

-- Work out everyone's points for this week and keep the copy (pg_cron, every 5 minutes).
create function public.lb_refresh() returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_week date := date_trunc('week', now() at time zone 'Asia/Kolkata')::date;
  v_from timestamptz := v_week::timestamp at time zone 'Asia/Kolkata';
begin
  -- one at a time; if one is already running, its copy is just as new
  if not pg_try_advisory_xact_lock(hashtextextended('repup-leaderboard', 0)) then
    return;
  end if;
  insert into public.leaderboard_cache (week_start, computed_at, rows)
  select v_week, now(), coalesce(jsonb_agg(jsonb_build_object(
           'u', s.user_id, 'n', public.lb_name(p.full_name), 'a', p.avatar_url,
           'p', s.points, 'w', s.workouts, 'r', s.prs)), '[]'::jsonb)
  from public.lb_scores(array(select id from public.profiles where leaderboard), v_from, v_from + interval '7 days') s
  join public.profiles p on p.id = s.user_id
  where s.points > 0
  on conflict (week_start) do update set computed_at = excluded.computed_at, rows = excluded.rows;
  delete from public.leaderboard_cache c where c.week_start < v_week - 14;
end $$;
revoke execute on function public.lb_refresh() from public, anon, authenticated;

-- This week's board for the signed-in person, in one call: the top 50, their
-- own live points (with how they add up) and their rank.
create function public.leaderboard() returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  v_me uuid := (select auth.uid());
  v_week date := date_trunc('week', now() at time zone 'Asia/Kolkata')::date;
  v_from timestamptz := v_week::timestamp at time zone 'Asia/Kolkata';
  v_to timestamptz := (v_week + 7)::timestamp at time zone 'Asia/Kolkata';
  v_cache public.leaderboard_cache;
  v_joined boolean := false;
  v_name text;
  v_avatar text;
  v_mine record;
  v_others jsonb;
  v_top jsonb;
  v_rank int;
  v_gap int;
begin
  if v_me is null then
    raise exception 'sign in first';
  end if;
  select coalesce(p.leaderboard, false), public.lb_name(p.full_name), p.avatar_url
    into v_joined, v_name, v_avatar
    from public.profiles p where p.id = v_me;
  v_joined := coalesce(v_joined, false);

  -- Everyone's points: the background copy. Only if there is none for this week yet
  -- (just after Monday 00:00) or the background job has stopped, work it out now.
  select * into v_cache from public.leaderboard_cache c where c.week_start = v_week;
  if v_cache.week_start is null or v_cache.computed_at < now() - interval '15 minutes' then
    perform public.lb_refresh();
    select * into v_cache from public.leaderboard_cache c where c.week_start = v_week;
  end if;

  select * into v_mine from public.lb_scores(array[v_me], v_from, v_to);

  -- Everyone else from the copy, and me live (if I'm on the board and have points).
  v_others := coalesce((select jsonb_agg(r) from jsonb_array_elements(v_cache.rows) r where r ->> 'u' <> v_me::text), '[]'::jsonb);
  if v_joined and v_mine.points > 0 then
    v_rank := 1 + (select count(*) from jsonb_array_elements(v_others) r where (r ->> 'p')::int > v_mine.points);
    v_gap := (select min((r ->> 'p')::int) - v_mine.points from jsonb_array_elements(v_others) r where (r ->> 'p')::int > v_mine.points);
    v_others := v_others || jsonb_build_array(jsonb_build_object(
      'u', v_me, 'n', v_name, 'a', v_avatar, 'p', v_mine.points, 'w', v_mine.workouts, 'r', v_mine.prs));
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
           'rank', x.rank, 'name', x.r ->> 'n', 'avatar', x.r ->> 'a', 'points', (x.r ->> 'p')::int,
           'workouts', (x.r ->> 'w')::int, 'prs', (x.r ->> 'r')::int, 'me', x.r ->> 'u' = v_me::text)
         order by x.rank, x.r ->> 'n'), '[]'::jsonb)
    into v_top
    from (
      select r, rank() over (order by (r ->> 'p')::int desc) as rank
      from jsonb_array_elements(v_others) r
      order by (r ->> 'p')::int desc, r ->> 'n'
      limit 50
    ) x;

  return jsonb_build_object(
    'resetsAt', v_to,
    'joined', v_joined,
    'total', jsonb_array_length(v_others),
    'me', jsonb_build_object('points', v_mine.points, 'workouts', v_mine.workouts, 'prs', v_mine.prs, 'rank', v_rank, 'gap', v_gap),
    'top', v_top
  );
end $$;
revoke execute on function public.leaderboard() from public, anon;
grant execute on function public.leaderboard() to authenticated;

-- Background job: refresh everyone's points every 5 minutes.
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'repup-leaderboard';
    perform cron.schedule('repup-leaderboard', '*/5 * * * *', $job$ select public.lb_refresh() $job$);
  else
    raise notice 'pg_cron not available here: leaderboard refreshes when opened instead';
  end if;
end $$;

notify pgrst, 'reload schema';
