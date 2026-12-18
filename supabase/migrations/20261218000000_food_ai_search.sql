-- Food search by AI: a search no food list has goes to the AI once; its foods
-- are saved to food_catalog (source 'ai'). Server only (service_role).

create table public.food_ai_queries (
  q          text primary key check (char_length(q) between 1 and 80),
  status     text not null check (status in ('pending', 'done', 'miss')),
  ids        text[] not null default '{}' check (cardinality(ids) <= 10),
  checked_at timestamptz not null default now()
);
alter table public.food_ai_queries enable row level security;
revoke all on public.food_ai_queries from anon, authenticated;
grant all on public.food_ai_queries to service_role;

create table public.food_ai_calls (
  user_id uuid not null references auth.users (id) on delete cascade,
  at      timestamptz not null default now()
);
create index food_ai_calls_user_at_idx on public.food_ai_calls (user_id, at);
alter table public.food_ai_calls enable row level security;
revoke all on public.food_ai_calls from anon, authenticated;
grant all on public.food_ai_calls to service_role;

-- 'claimed': this request asks the AI. 'busy': someone is asking (or it's known). 'limit': too many this minute.
-- p_redo: the saved answer's foods are gone, ask again.
create function public.food_ai_claim(p_q text, p_user uuid, p_per_minute int, p_redo boolean default false)
returns text
language plpgsql security definer set search_path = '' as $$
declare
  n int;
  got text;
begin
  perform pg_advisory_xact_lock(hashtextextended('food-ai:' || p_user::text, 0));
  delete from public.food_ai_calls c where c.user_id = p_user and c.at < now() - interval '5 minutes';
  select count(*) into n from public.food_ai_calls c where c.user_id = p_user and c.at > now() - interval '1 minute';
  if n >= p_per_minute then
    return 'limit';
  end if;
  insert into public.food_ai_queries as k (q, status) values (p_q, 'pending')
  on conflict (q) do update set status = 'pending', ids = '{}', checked_at = now()
    where (k.status = 'pending' and k.checked_at < now() - interval '1 minute')
       or (k.status = 'miss' and k.checked_at < now() - interval '30 days')
       or (k.status = 'done' and p_redo)
  returning k.q into got;
  if got is null then
    return 'busy';
  end if;
  insert into public.food_ai_calls (user_id) values (p_user);
  return 'claimed';
end $$;
revoke execute on function public.food_ai_claim(text, uuid, int, boolean) from public, anon, authenticated;
grant execute on function public.food_ai_claim(text, uuid, int, boolean) to service_role;

notify pgrst, 'reload schema';
