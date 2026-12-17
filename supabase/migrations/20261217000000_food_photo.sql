-- =====================================================================
-- Food from a photo (Add food → camera).
--
-- The photo itself is never stored anywhere. Kept here is only that a photo
-- was checked (who and when), for the daily limit: 10 per person per day,
-- counted by the server (the app can't change it). Rows older than 2 days are
-- dropped as new photos come in, so this table stays tiny.
--
-- Foods the AI estimated from a photo that no list had are saved to the
-- shared food list with source 'ai' (shown as "AI estimate"), and can be
-- logged with that source.
-- =====================================================================

-- ---------- 1. photos checked (for the daily limit) ----------
create table public.food_photo_scans (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index food_photo_scans_user_time_idx on public.food_photo_scans (user_id, created_at);
alter table public.food_photo_scans enable row level security;
-- No policies: only the server (service_role) reads or writes it.
revoke all on public.food_photo_scans from anon, authenticated;
grant all on public.food_photo_scans to service_role;

-- Claim one of today's photos for `p_user` (today = since `p_since`, their own midnight).
-- Count and save happen under a per-person lock, so many requests at once can't pass the limit.
-- Returns the new row and how many photos that makes today; nothing when the limit is reached.
create function public.food_photo_claim(p_user uuid, p_since timestamptz, p_limit int)
returns table (scan_id bigint, used int)
language plpgsql security definer set search_path = '' as $$
declare
  n int;
  new_id bigint;
begin
  perform pg_advisory_xact_lock(hashtextextended('food-photo:' || p_user::text, 0));
  delete from public.food_photo_scans s where s.user_id = p_user and s.created_at < now() - interval '2 days';
  select count(*) into n from public.food_photo_scans s where s.user_id = p_user and s.created_at >= p_since;
  if n >= p_limit then
    return;
  end if;
  insert into public.food_photo_scans (user_id) values (p_user) returning id into new_id;
  return query select new_id, n + 1;
end $$;
revoke execute on function public.food_photo_claim(uuid, timestamptz, int) from public, anon, authenticated;
grant execute on function public.food_photo_claim(uuid, timestamptz, int) to service_role;

-- ---------- 2. a source for foods the AI estimated from a photo ----------
alter table public.food_catalog drop constraint if exists food_catalog_source_check;
alter table public.food_catalog add constraint food_catalog_source_check
  check (source in ('usda', 'off', 'web', 'user', 'repup', 'ai'));
-- A logged food keeps its source, so the diary accepts it too.
alter table public.food_logs drop constraint if exists food_logs_source_check;
alter table public.food_logs add constraint food_logs_source_check
  check (source in ('local', 'usda', 'off', 'web', 'user', 'quick', 'repup', 'ai'));

notify pgrst, 'reload schema';
