-- =====================================================================
-- RepUp — Coach keeps separate chats
--  - Each message belongs to a chat (chat_id). Opening Coach starts a new
--    chat; History lists the person's earlier chats to open and continue.
--  - Messages from before this change become one chat per person.
--  - The daily question limit still counts all of a person's questions,
--    whatever chat they are in.
-- =====================================================================

alter table public.coach_messages add column if not exists chat_id uuid;

-- One fixed chat id per person for messages saved without one (everything
-- from before, and anything the older app version saves until it updates).
create function public.coach_legacy_chat(p_user uuid) returns uuid
language sql immutable set search_path = '' as $$
  select md5('repup-coach-chat:' || p_user::text)::uuid
$$;

update public.coach_messages set chat_id = public.coach_legacy_chat(user_id) where chat_id is null;

create function public.coach_messages_chat() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.chat_id is null then
    new.chat_id := public.coach_legacy_chat(new.user_id);
  end if;
  return new;
end $$;
create trigger coach_messages_chat before insert on public.coach_messages
  for each row execute function public.coach_messages_chat();

alter table public.coach_messages alter column chat_id set not null;
create index coach_messages_chat_idx on public.coach_messages (user_id, chat_id, created_at);

-- Same as coach_ask (the daily limit, counted across all chats), saving the
-- question into chat `p_chat`. The older 4-argument version stays for the
-- app version still running until it updates.
create function public.coach_ask(p_user uuid, p_chat uuid, p_question text, p_since timestamptz, p_limit int)
returns table (msg_id bigint, asked int)
language plpgsql security definer set search_path = '' as $$
declare
  n int;
  new_id bigint;
begin
  perform pg_advisory_xact_lock(hashtextextended('coach:' || p_user::text, 0));
  select count(*) into n from public.coach_messages m
    where m.user_id = p_user and m.role = 'user' and m.created_at >= p_since;
  if n >= p_limit then
    return;
  end if;
  insert into public.coach_messages (user_id, chat_id, role, content) values (p_user, p_chat, 'user', p_question)
    returning id into new_id;
  return query select new_id, n + 1;
end $$;
revoke execute on function public.coach_ask(uuid, uuid, text, timestamptz, int) from public, anon, authenticated;
grant execute on function public.coach_ask(uuid, uuid, text, timestamptz, int) to service_role;

-- A person's chats for History, newest first: the first question is the title.
create function public.coach_chats(p_user uuid, p_limit int)
returns table (chat_id uuid, title text, last_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select m.chat_id,
         left((array_agg(m.content order by m.created_at, m.id) filter (where m.role = 'user'))[1], 120),
         max(m.created_at)
  from public.coach_messages m
  where m.user_id = p_user
  group by m.chat_id
  order by max(m.created_at) desc, max(m.id) desc
  limit least(greatest(p_limit, 1), 100)
$$;
revoke execute on function public.coach_chats(uuid, int) from public, anon, authenticated;
grant execute on function public.coach_chats(uuid, int) to service_role;
revoke execute on function public.coach_legacy_chat(uuid) from public, anon, authenticated;
revoke execute on function public.coach_messages_chat() from public, anon, authenticated;
grant execute on function public.coach_legacy_chat(uuid) to service_role;
grant execute on function public.coach_messages_chat() to service_role;

notify pgrst, 'reload schema';
