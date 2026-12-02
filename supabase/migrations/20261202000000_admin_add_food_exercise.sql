-- =====================================================================
-- RepUp — admins add (and fix) shared foods and exercises
--  - Foods an admin adds get their own source, 'repup' ("✓ RepUp" in the
--    app): checked by the RepUp team. They show in everyone's food search.
--  - Foods can carry other names (Hindi / Hinglish: "dahi, curd"), which are
--    searched too.
--  - admin_save_food / admin_save_exercise add a new one (p_id null) or fix
--    an existing one. admin_food gives one food in full, for the edit form.
--  - Every function checks "is this person an admin?" itself
--    (_admin_guard) and writes the admin log, so nothing in the app grants
--    access on its own. Numbers go through the same checks as every food.
-- =====================================================================

-- ---------- 1. a source for foods added by the RepUp team ----------
alter table public.food_catalog drop constraint if exists food_catalog_source_check;
alter table public.food_catalog add constraint food_catalog_source_check
  check (source in ('usda', 'off', 'web', 'user', 'repup'));
-- A logged food keeps its source, so the diary accepts it too.
alter table public.food_logs drop constraint if exists food_logs_source_check;
alter table public.food_logs add constraint food_logs_source_check
  check (source in ('local', 'usda', 'off', 'web', 'user', 'quick', 'repup'));

-- ---------- 2. other names, searched with the name ----------
alter table public.food_catalog add column if not exists aliases text
  check (aliases is null or char_length(aliases) <= 200);
drop index if exists public.food_catalog_search_idx;
alter table public.food_catalog drop column if exists search;
alter table public.food_catalog add column search text
  generated always as (lower(name || ' ' || coalesce(brand, '') || ' ' || coalesce(aliases, ''))) stored;
create index food_catalog_search_idx on public.food_catalog using gin (search extensions.gin_trgm_ops);

-- ---------- 3. add or fix a food ----------
create function public.admin_save_food(
  p_id text,
  p_name text,
  p_brand text,
  p_aliases text,
  p_barcode text,
  p_kcal numeric,
  p_protein numeric,
  p_carbs numeric,
  p_fat numeric,
  p_servings jsonb default '[]'::jsonb,
  p_liquid boolean default false
) returns public.food_catalog
language plpgsql security definer set search_path = '' as $$
declare
  me        uuid := (select auth.uid());
  v_name    text := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
  v_brand   text := nullif(regexp_replace(trim(coalesce(p_brand, '')), '\s+', ' ', 'g'), '');
  v_aliases text := nullif(regexp_replace(trim(coalesce(p_aliases, '')), '\s+', ' ', 'g'), '');
  v_barcode text := nullif(trim(coalesce(p_barcode, '')), '');
  v_serv    jsonb := coalesce(p_servings, '[]'::jsonb);
  v_row     public.food_catalog;
begin
  perform public._admin_guard();

  if char_length(v_name) not between 2 and 120 then
    raise exception 'The name needs 2 to 120 letters.' using errcode = '22023';
  end if;
  if char_length(coalesce(v_brand, '')) > 80 then
    raise exception 'The brand can be at most 80 letters.' using errcode = '22023';
  end if;
  if char_length(coalesce(v_aliases, '')) > 200 then
    raise exception 'Other names can be at most 200 letters.' using errcode = '22023';
  end if;
  if v_barcode is not null and v_barcode !~ '^[0-9]{6,14}$' then
    raise exception 'A barcode is 6 to 14 digits.' using errcode = '22023';
  end if;
  if p_kcal is null or p_protein is null or p_carbs is null or p_fat is null then
    raise exception 'Fill in calories, protein, carbs and fat.' using errcode = '22023';
  end if;
  -- Up to 5 servings, each a short label and a sane number of grams.
  if jsonb_typeof(v_serv) <> 'array' or jsonb_array_length(v_serv) > 5 or length(v_serv::text) > 1000
     or exists (
       select 1 from jsonb_array_elements(v_serv) e
        where jsonb_typeof(e) <> 'object'
           or jsonb_typeof(e -> 'label') is distinct from 'string'
           or char_length(trim(e ->> 'label')) not between 1 and 40
           or jsonb_typeof(e -> 'grams') is distinct from 'number'
           or (e ->> 'grams')::numeric not between 0.1 and 5000
     ) then
    raise exception 'Check the servings: up to 5, each a name and 0.1 to 5000 grams.' using errcode = '22023';
  end if;
  if v_barcode is not null and exists (
    select 1 from public.food_catalog where barcode = v_barcode and (p_id is null or id <> p_id)
  ) then
    raise exception 'That barcode is already in the food list.' using errcode = '23505';
  end if;

  if p_id is null then
    insert into public.food_catalog (id, source, name, brand, aliases, barcode, kcal, protein, carbs, fat, servings, liquid, created_by)
    values ('repup:' || gen_random_uuid(), 'repup', v_name, v_brand, v_aliases, v_barcode,
            round(p_kcal, 1), round(p_protein, 1), round(p_carbs, 1), round(p_fat, 1), v_serv, coalesce(p_liquid, false), me)
    returning * into v_row;
    perform public._admin_log('add_food', null, jsonb_build_object('food_id', v_row.id, 'name', v_row.name));
  else
    update public.food_catalog
       set name = v_name, brand = v_brand, aliases = v_aliases, barcode = v_barcode,
           kcal = round(p_kcal, 1), protein = round(p_protein, 1), carbs = round(p_carbs, 1), fat = round(p_fat, 1),
           servings = v_serv, liquid = coalesce(p_liquid, false)
     where id = p_id
    returning * into v_row;
    if not found then
      raise exception 'That food is no longer in the list.' using errcode = 'P0002';
    end if;
    perform public._admin_log('edit_food', null, jsonb_build_object('food_id', v_row.id, 'name', v_row.name));
  end if;
  return v_row;
exception
  -- The table's own rule: calories must match protein, carbs and fat.
  when check_violation then
    raise exception 'These numbers don’t add up: calories should be close to 4 × protein + 4 × carbs + 9 × fat (per 100 g).' using errcode = '22023';
end $$;
revoke execute on function public.admin_save_food(text, text, text, text, text, numeric, numeric, numeric, numeric, jsonb, boolean) from public, anon;
grant execute on function public.admin_save_food(text, text, text, text, text, numeric, numeric, numeric, numeric, jsonb, boolean) to authenticated;

-- One food in full, for the edit form.
create function public.admin_food(p_id text)
returns setof public.food_catalog
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public._admin_guard();
  return query select * from public.food_catalog where id = p_id;
end $$;
revoke execute on function public.admin_food(text) from public, anon;
grant execute on function public.admin_food(text) to authenticated;

-- ---------- 4. add or fix an exercise ----------
create function public.admin_save_exercise(p_id text, p_name text, p_muscle text, p_equipment text)
returns public.exercise_catalog
language plpgsql security definer set search_path = '' as $$
declare
  v_name text := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
  v_key  text := lower(regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g'));
  v_row  public.exercise_catalog;
begin
  perform public._admin_guard();

  if char_length(v_name) not between 2 and 60 then
    raise exception 'The name needs 2 to 60 letters.' using errcode = '22023';
  end if;
  if p_muscle is null or p_muscle not in ('Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs', 'Glutes', 'Core', 'Full Body') then
    raise exception 'Pick a muscle group.' using errcode = '22023';
  end if;
  if p_equipment is null or p_equipment not in ('Barbell', 'Dumbbell', 'Machine', 'Cable', 'Bodyweight', 'Kettlebell', 'Other') then
    raise exception 'Pick the equipment.' using errcode = '22023';
  end if;
  if exists (select 1 from public.exercise_catalog where name_key = v_key and (p_id is null or id <> p_id)) then
    raise exception 'An exercise with this name is already in the shared list.' using errcode = '23505';
  end if;

  if p_id is null then
    insert into public.exercise_catalog (name, name_key, muscle, equipment, created_by)
    values (v_name, v_key, p_muscle, p_equipment, (select auth.uid()))
    returning * into v_row;
    perform public._admin_log('add_shared_exercise', null, jsonb_build_object('exercise_id', v_row.id, 'name', v_row.name));
  else
    update public.exercise_catalog
       set name = v_name, name_key = v_key, muscle = p_muscle, equipment = p_equipment
     where id = p_id
    returning * into v_row;
    if not found then
      raise exception 'That exercise is no longer in the list.' using errcode = 'P0002';
    end if;
    perform public._admin_log('edit_shared_exercise', null, jsonb_build_object('exercise_id', v_row.id, 'name', v_row.name));
  end if;
  return v_row;
end $$;
revoke execute on function public.admin_save_exercise(text, text, text, text) from public, anon;
grant execute on function public.admin_save_exercise(text, text, text, text) to authenticated;

-- ---------- 5. food stats count the RepUp ones too ----------
create or replace function public.admin_food_stats() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform public._admin_guard();
  return jsonb_build_object(
    'usda', (select count(*) from public.food_catalog where source = 'usda'),
    'off', (select count(*) from public.food_catalog where source = 'off'),
    'web', (select count(*) from public.food_catalog where source = 'web'),
    'user', (select count(*) from public.food_catalog where source = 'user'),
    'repup', (select count(*) from public.food_catalog where source = 'repup'),
    'logs', (select count(*) from public.food_logs where not deleted),
    'loggers_7d', (select count(distinct user_id) from public.food_logs where not deleted and date >= current_date - 6),
    'with_goal', (select count(*) from public.food_goals where not deleted)
  );
end $$;
revoke execute on function public.admin_food_stats() from public, anon;
grant execute on function public.admin_food_stats() to authenticated;

notify pgrst, 'reload schema';
