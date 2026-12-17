-- =====================================================================
-- RepUp — leaderboard: no weekly cap on bests
--  - Before: +5 for each own best beaten, at most 6 a week (30 points).
--  - Now: +5 for every exercise where you beat your own best, no cap. People
--    who train different exercises on different days get credit for each.
--  - Everything else is the same: each exercise counts once a week, it must
--    beat your best from the previous 8 weeks (a new exercise has nothing to
--    beat yet), a jump over 25% doesn't count, and only workouts that count
--    (3+ working sets, first of the day) can give a best.
--      +10 each workout day · +5 each best · +20 for 3+ workouts in the week
--  - Same function signature, so leaderboard() and the 30-minute refresh pick
--    it up as is. This week's stored points update on the next refresh; past
--    weeks stay as they were.
-- =====================================================================

create or replace function public.lb_scores(p_users uuid[], p_from timestamptz, p_to timestamptz)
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
beat as ( -- your own best beaten, by at most 25%; each exercise once a week, no cap on how many
  select distinct on (m.user_id, m.ex) m.user_id, m.ex, m.started_at
  from metric m join valid v on v.wid = m.wid and v.user_id = m.user_id
  where m.started_at >= p_from and m.prev is not null and m.m > m.prev and m.m <= m.prev * 1.25
  order by m.user_id, m.ex, m.started_at
),
counts as (
  select u.id as user_id,
         coalesce(vw.n, 0)::int as workouts,
         coalesce(bt.n, 0)::int as prs
  from unnest(p_users) as u(id)
  left join (select user_id, count(*) as n from valid group by user_id) vw on vw.user_id = u.id
  left join (select user_id, count(*) as n from beat group by user_id) bt on bt.user_id = u.id
)
select user_id, workouts * 10 + prs * 5 + case when workouts >= 3 then 20 else 0 end, workouts, prs from counts
$$;
revoke execute on function public.lb_scores(uuid[], timestamptz, timestamptz) from public, anon, authenticated;
