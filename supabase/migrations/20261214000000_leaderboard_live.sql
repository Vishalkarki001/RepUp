-- =====================================================================
-- RepUp — leaderboard, live
-- The rules don't change (see 20261211020000_leaderboard.sql: lb_scores).
-- What changes is how fast the board sees a workout:
--  - Each person's points for the week are kept as their own row
--    (leaderboard_scores) and worked out again the moment one of their
--    workouts is saved, edited or deleted (a trigger), or they join or
--    leave the board. Only that person's points are worked out, never
--    everyone's, so it stays cheap with many users (about 10 ms added to a
--    save). The background job stays as a safety net (every 30 minutes).
--  - Working out the points can never stop a workout from being saved: any
--    error there is logged and skipped, and the safety net catches up.
--  - Names and photos are read live from profiles, so a new photo shows at once.
--  - The board also tells you which of your days counted (and why one didn't),
--    your place last week, and last week's winner.
--  - Last week's points stay open until Monday 12:00 India time, so a workout
--    done on Sunday night and saved late (no internet) still counts there.
--    After that, last week is final.
-- =====================================================================

create table public.leaderboard_scores (
  week_start date not null,                  -- Monday, India time
  user_id    uuid not null references public.profiles (id) on delete cascade,
  points     int  not null,
  workouts   int  not null,
  prs        int  not null,
  updated_at timestamptz not null default now(),
  primary key (week_start, user_id)
);
create index leaderboard_scores_rank_idx on public.leaderboard_scores (week_start, points desc);
alter table public.leaderboard_scores enable row level security;
revoke all on public.leaderboard_scores from anon, authenticated;

-- The Monday (India time) of the week that `at` falls in.
create function public.lb_week(p_at timestamptz) returns date
language sql stable set search_path = '' as $$
  select date_trunc('week', p_at at time zone 'Asia/Kolkata')::date
$$;
revoke execute on function public.lb_week(timestamptz) from public, anon, authenticated;

-- Work out and keep these people's points for one week. A person with no
-- points has no row. Rewrites a row only when the numbers changed.
create function public.lb_store_week(p_users uuid[], p_week date) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_from timestamptz := p_week::timestamp at time zone 'Asia/Kolkata';
begin
  with s as (
    select * from public.lb_scores(p_users, v_from, v_from + interval '7 days')
  ), up as (
    insert into public.leaderboard_scores as t (week_start, user_id, points, workouts, prs, updated_at)
    select p_week, s.user_id, s.points, s.workouts, s.prs, now() from s where s.points > 0
    on conflict (week_start, user_id) do update
      set points = excluded.points, workouts = excluded.workouts, prs = excluded.prs, updated_at = now()
      where (t.points, t.workouts, t.prs) is distinct from (excluded.points, excluded.workouts, excluded.prs)
  )
  delete from public.leaderboard_scores d
  using s
  where d.week_start = p_week and d.user_id = s.user_id and s.points = 0;
end $$;
revoke execute on function public.lb_store_week(uuid[], date) from public, anon, authenticated;

-- Bring these people's rows up to date: this week, and last week while it is
-- still open. Someone not on the board has no row this week.
create function public.lb_update(p_users uuid[]) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_week date := public.lb_week(now());
  v_from timestamptz := v_week::timestamp at time zone 'Asia/Kolkata';
  v_on uuid[];
begin
  v_on := array(select p.id from public.profiles p where p.id = any (p_users) and p.leaderboard);
  delete from public.leaderboard_scores s
  where s.week_start = v_week and s.user_id = any (p_users) and not (s.user_id = any (v_on));
  if cardinality(v_on) = 0 then
    return;
  end if;
  perform public.lb_store_week(v_on, v_week);
  if now() < v_from + interval '12 hours' then
    perform public.lb_store_week(v_on, v_week - 7);
  end if;
end $$;
revoke execute on function public.lb_update(uuid[]) from public, anon, authenticated;

-- A workout was saved, edited or deleted: update that person's points.
-- Statement level, so one sync of many workouts works it out once per person.
-- Only workouts recent enough to matter (last week, or the 8 weeks of "your
-- best" before it). Never blocks the save.
create function public.lb_workouts_changed() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  v_since timestamptz := (public.lb_week(now()) - 7)::timestamp at time zone 'Asia/Kolkata' - interval '56 days';
  v_users uuid[];
begin
  if tg_op = 'INSERT' then
    v_users := array(select distinct n.user_id from lb_new n where n.started_at >= v_since);
  elsif tg_op = 'UPDATE' then
    v_users := array(
      select n.user_id from lb_new n where n.started_at >= v_since
      union
      select o.user_id from lb_old o where o.started_at >= v_since);
  else
    v_users := array(select distinct o.user_id from lb_old o where o.started_at >= v_since);
  end if;
  if cardinality(v_users) > 0 then
    begin
      perform public.lb_update(v_users);
    exception when others then
      raise warning 'leaderboard: points not updated (%), the background job will catch up', sqlerrm;
    end;
  end if;
  return null;
end $$;
revoke execute on function public.lb_workouts_changed() from public, anon, authenticated;

create trigger lb_workouts_inserted after insert on public.workouts
  referencing new table as lb_new for each statement execute function public.lb_workouts_changed();
create trigger lb_workouts_updated after update on public.workouts
  referencing old table as lb_old new table as lb_new for each statement execute function public.lb_workouts_changed();
create trigger lb_workouts_deleted after delete on public.workouts
  referencing old table as lb_old for each statement execute function public.lb_workouts_changed();

-- Joined or left the board: show or hide them at once.
create function public.lb_profile_changed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  begin
    perform public.lb_update(array[new.id]);
  exception when others then
    raise warning 'leaderboard: join/leave not applied yet (%), the background job will catch up', sqlerrm;
  end;
  return null;
end $$;
revoke execute on function public.lb_profile_changed() from public, anon, authenticated;

create trigger lb_profile_changed after update of leaderboard on public.profiles
  for each row when (old.leaderboard is distinct from new.leaderboard)
  execute function public.lb_profile_changed();

-- Which days this week (India time) someone finished a workout, how many, and
-- whether the day counted (+10): one of them had 3+ working sets. The same
-- set rules as lb_scores, so a day shown as counted is a workout counted there.
create function public.lb_days(p_user uuid, p_from timestamptz, p_to timestamptz)
returns table (day date, workouts int, counted boolean)
language sql stable security definer set search_path = '' as $$
with wk as (
  select t.id, t.started_at, t.exercises
  from public.workouts t
  where t.user_id = p_user and not t.deleted and t.finished_at is not null
    and t.finished_at >= t.started_at
    and t.started_at >= p_from and t.started_at < p_to
    and t.started_at <= now() + interval '1 hour'
    and jsonb_typeof(t.exercises) = 'array'
),
raw as (
  select wk.id, e ->> 'exerciseId' as ex,
         case when jsonb_typeof(s -> 'weight') = 'number' then (s ->> 'weight')::numeric else 0 end as kg,
         case when jsonb_typeof(s -> 'reps') = 'number' then (s ->> 'reps')::numeric end as reps,
         s ->> 'done' = 'true' and coalesce(s ->> 'warmup', 'false') <> 'true' as working
  from wk
  cross join lateral jsonb_array_elements(wk.exercises) e
  cross join lateral jsonb_array_elements(
    case when jsonb_typeof(e) = 'object' and jsonb_typeof(e -> 'sets') = 'array' then e -> 'sets' else '[]'::jsonb end) s
  where jsonb_typeof(s) = 'object'
),
n as (
  select id, count(*) as n from raw
  where working and ex is not null and reps between 1 and 100 and kg between 0 and 1000
  group by id
)
select (wk.started_at at time zone 'Asia/Kolkata')::date, count(*)::int, coalesce(bool_or(n.n >= 3), false)
from wk left join n on n.id = wk.id
group by 1
order by 1
$$;
revoke execute on function public.lb_days(uuid, timestamptz, timestamptz) from public, anon, authenticated;

-- The safety net: everyone on the board, this week (and last week while it is
-- open, or when asked). Keeps only this week and last week.
drop function public.lb_refresh();
create function public.lb_refresh(p_last_week boolean default false) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_week date := public.lb_week(now());
  v_from timestamptz := v_week::timestamp at time zone 'Asia/Kolkata';
  v_on uuid[];
begin
  if not pg_try_advisory_xact_lock(hashtextextended('repup-leaderboard', 0)) then
    return; -- one at a time
  end if;
  v_on := array(select p.id from public.profiles p where p.leaderboard);
  delete from public.leaderboard_scores s
  where s.week_start = v_week and not (s.user_id = any (v_on));
  perform public.lb_store_week(v_on, v_week);
  if p_last_week or now() < v_from + interval '12 hours' then
    perform public.lb_store_week(v_on, v_week - 7);
  end if;
  delete from public.leaderboard_scores s where s.week_start < v_week - 7;
end $$;
revoke execute on function public.lb_refresh(boolean) from public, anon, authenticated;

-- The board for the signed-in person, in one call.
create or replace function public.leaderboard() returns jsonb
language plpgsql volatile security definer set search_path = '' as $$
declare
  v_me uuid := (select auth.uid());
  v_week date := public.lb_week(now());
  v_last date := public.lb_week(now()) - 7;
  v_from timestamptz := v_week::timestamp at time zone 'Asia/Kolkata';
  v_to timestamptz := v_from + interval '7 days';
  v_joined boolean;
  v_mine record;
  v_rank int;
  v_gap int;
  v_total int;
  v_top jsonb;
  v_days jsonb;
  v_last_me jsonb;
  v_winners jsonb;
begin
  if v_me is null then
    raise exception 'sign in first';
  end if;
  select coalesce(p.leaderboard, false) into v_joined from public.profiles p where p.id = v_me;
  v_joined := coalesce(v_joined, false);

  -- My points, worked out now, and my row kept in step with them.
  select * into v_mine from public.lb_scores(array[v_me], v_from, v_to);
  if v_joined and v_mine.points > 0 then
    insert into public.leaderboard_scores as t (week_start, user_id, points, workouts, prs, updated_at)
    values (v_week, v_me, v_mine.points, v_mine.workouts, v_mine.prs, now())
    on conflict (week_start, user_id) do update
      set points = excluded.points, workouts = excluded.workouts, prs = excluded.prs, updated_at = now()
      where (t.points, t.workouts, t.prs) is distinct from (excluded.points, excluded.workouts, excluded.prs);
  else
    delete from public.leaderboard_scores s where s.week_start = v_week and s.user_id = v_me;
  end if;

  -- Everyone on the board with points this week: the top 50, with ties sharing a rank.
  select count(*)::int into v_total
  from public.leaderboard_scores s join public.profiles p on p.id = s.user_id and p.leaderboard
  where s.week_start = v_week and s.points > 0;

  select coalesce(jsonb_agg(jsonb_build_object(
           'rank', x.rk, 'name', x.name, 'avatar', x.avatar_url, 'points', x.points,
           'workouts', x.workouts, 'prs', x.prs, 'me', x.user_id = v_me)
         order by x.rk, x.name, x.user_id), '[]'::jsonb)
    into v_top
  from (
    select s.user_id, s.points, s.workouts, s.prs, p.avatar_url, public.lb_name(p.full_name) as name,
           rank() over (order by s.points desc) as rk
    from public.leaderboard_scores s join public.profiles p on p.id = s.user_id and p.leaderboard
    where s.week_start = v_week and s.points > 0
    order by s.points desc, public.lb_name(p.full_name), s.user_id
    limit 50
  ) x;

  if v_joined and v_mine.points > 0 then
    select 1 + count(*)::int, min(s.points) - v_mine.points into v_rank, v_gap
    from public.leaderboard_scores s join public.profiles p on p.id = s.user_id and p.leaderboard
    where s.week_start = v_week and s.points > v_mine.points;
  end if;

  -- My days this week.
  select coalesce(jsonb_agg(jsonb_build_object(
           'date', to_char(d.day, 'YYYY-MM-DD'), 'workouts', d.workouts,
           'status', case when d.counted then 'counted' else 'fewSets' end) order by d.day), '[]'::jsonb)
    into v_days
  from public.lb_days(v_me, v_from, v_to) d;

  -- Last week: my place (if I was on the board) and the winner(s).
  select jsonb_build_object('points', s.points, 'rank', 1 + (
           select count(*)::int from public.leaderboard_scores o join public.profiles op on op.id = o.user_id and op.leaderboard
           where o.week_start = v_last and o.points > s.points))
    into v_last_me
  from public.leaderboard_scores s
  where s.week_start = v_last and s.user_id = v_me and s.points > 0 and v_joined;

  select coalesce(jsonb_agg(jsonb_build_object('name', w.name, 'avatar', w.avatar_url, 'points', w.points, 'me', w.user_id = v_me)
           order by w.name), '[]'::jsonb)
    into v_winners
  from (
    select s.user_id, s.points, p.avatar_url, public.lb_name(p.full_name) as name
    from public.leaderboard_scores s join public.profiles p on p.id = s.user_id and p.leaderboard
    where s.week_start = v_last and s.points > 0 and s.points = (
      select max(o.points) from public.leaderboard_scores o join public.profiles op on op.id = o.user_id and op.leaderboard
      where o.week_start = v_last)
    order by public.lb_name(p.full_name), s.user_id
    limit 3
  ) w;

  return jsonb_build_object(
    'resetsAt', v_to,
    'joined', v_joined,
    'total', v_total,
    'me', jsonb_build_object('points', v_mine.points, 'workouts', v_mine.workouts, 'prs', v_mine.prs,
                             'rank', v_rank, 'gap', v_gap, 'days', v_days),
    'lastWeek', v_last_me,
    'lastWinners', v_winners,
    'top', v_top
  );
end $$;
revoke execute on function public.leaderboard() from public, anon;
grant execute on function public.leaderboard() to authenticated;

-- The old shared copy is replaced by leaderboard_scores.
drop table public.leaderboard_cache;

-- Fill this week and last week now, so the board is right from the first open.
select public.lb_refresh(true);

-- Safety net every 30 minutes (pg_cron, where available). The triggers keep the
-- board live; this only catches up if one of them was skipped.
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'repup-leaderboard';
    perform cron.schedule('repup-leaderboard', '*/30 * * * *', $job$ select public.lb_refresh() $job$);
  else
    raise notice 'pg_cron not available here: the board is kept up to date by the triggers alone';
  end if;
end $$;
