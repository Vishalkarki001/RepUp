-- =====================================================================
-- RepUp — "Visitors" in the admin panel: who visits the public pages,
-- where they came from, and how far they get.
--  - site_visits: one row per page view of a public page (and /login).
--    No cookies, no names, no IP addresses: `visitor` is a one-way code
--    made from the browser + network that changes every day (India time),
--    so nobody can be followed from one day to the next.
--  - log_visit(): the only way in (server only), with limits so a script
--    can't fill the table.
--  - admin_visitors(): the numbers for the admin panel (admins only).
--  - Rows older than 90 days are deleted every night.
-- =====================================================================

create table public.site_visits (
  id      bigint generated always as identity primary key,
  at      timestamptz not null default now(),
  visitor text not null check (char_length(visitor) between 8 and 64),
  path    text not null check (char_length(path) between 1 and 200),
  source  text not null check (char_length(source) between 1 and 40),
  country text check (country is null or country ~ '^[A-Z]{2}$'),
  device  text not null check (device in ('mobile', 'tablet', 'desktop'))
);
create index site_visits_at_idx on public.site_visits (at);
create index site_visits_visitor_idx on public.site_visits (visitor, at);

alter table public.site_visits enable row level security;
-- No policies: people can't read or write it directly; the functions below do.
revoke all on public.site_visits from anon, authenticated;
grant all on public.site_visits to service_role;

-- Save one page view. Limits: 300 views a day for one visitor, 200,000 a day for everyone.
create function public.log_visit(p_visitor text, p_path text, p_source text, p_country text, p_device text)
returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.site_visits where visitor = p_visitor and at > now() - interval '1 day') >= 300 then
    return false;
  end if;
  if not public.rate_hit('visits:all', 200000) then
    return false;
  end if;
  insert into public.site_visits (visitor, path, source, country, device)
    values (p_visitor, p_path, p_source, p_country, p_device);
  return true;
end $$;
revoke execute on function public.log_visit(text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.log_visit(text, text, text, text, text) to service_role;

-- Admin: the last `p_days` days (India time, today included) in numbers.
create function public.admin_visitors(p_days integer default 7)
returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  d          int  := least(greatest(coalesce(p_days, 7), 1), 90);
  today      date := (now() at time zone 'Asia/Kolkata')::date;
  first_day  date := today - (d - 1);
  since      timestamptz := first_day::timestamp at time zone 'Asia/Kolkata';
  result     jsonb;
begin
  perform public._admin_guard();

  with v as (
    select visitor, path, source, country, device, (at at time zone 'Asia/Kolkata')::date as day
      from public.site_visits
     where at >= since
  ),
  joined as (
    select u.id from auth.users u where u.created_at >= since
  ),
  per_day as (
    select day, count(distinct visitor) as visitors, count(*) as views from v group by day
  )
  select jsonb_build_object(
    'days', d,
    'visitors', (select count(distinct visitor) from v),
    'views', (select count(*) from v),
    'login_visitors', (select count(distinct visitor) from v where path = '/login'),
    'signups', (select count(*) from joined),
    'active_signups', (
      select count(*) from joined j
       where exists (select 1 from public.workouts w where w.user_id = j.id)
          or exists (select 1 from public.runs r where r.user_id = j.id)
          or exists (select 1 from public.food_logs f where f.user_id = j.id)
    ),
    'daily', (
      select coalesce(jsonb_agg(jsonb_build_object('day', g.day::date, 'visitors', coalesce(p.visitors, 0), 'views', coalesce(p.views, 0)) order by g.day), '[]'::jsonb)
        from generate_series(first_day::timestamp, today::timestamp, interval '1 day') as g(day)
        left join per_day p on p.day = g.day::date
    ),
    'sources', (
      select coalesce(jsonb_agg(jsonb_build_object('name', s.source, 'visitors', s.n) order by s.n desc, s.source), '[]'::jsonb)
        from (select source, count(distinct visitor) as n from v group by source order by n desc, source limit 10) s
    ),
    'countries', (
      select coalesce(jsonb_agg(jsonb_build_object('code', c.country, 'visitors', c.n) order by c.n desc, c.country), '[]'::jsonb)
        from (select country, count(distinct visitor) as n from v group by country order by n desc, country nulls last limit 10) c
    ),
    'pages', (
      select coalesce(jsonb_agg(jsonb_build_object('path', pg.path, 'views', pg.views, 'visitors', pg.n) order by pg.views desc, pg.path), '[]'::jsonb)
        from (select path, count(*) as views, count(distinct visitor) as n from v group by path order by views desc, path limit 10) pg
    ),
    'devices', (
      select coalesce(jsonb_agg(jsonb_build_object('name', dv.device, 'visitors', dv.n) order by dv.n desc), '[]'::jsonb)
        from (select device, count(distinct visitor) as n from v group by device) dv
    )
  ) into result;
  return result;
end $$;
revoke execute on function public.admin_visitors(integer) from public, anon;
grant execute on function public.admin_visitors(integer) to authenticated;

-- Nightly clean-up: keep 90 days.
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'repup-visits-cleanup';
    perform cron.schedule('repup-visits-cleanup', '23 3 * * *', $job$ delete from public.site_visits where at < now() - interval '90 days' $job$);
  else
    raise notice 'pg_cron not available here: visits clean-up not scheduled';
  end if;
end $$;

notify pgrst, 'reload schema';
