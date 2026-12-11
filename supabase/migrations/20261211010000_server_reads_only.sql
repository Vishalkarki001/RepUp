-- =====================================================================
-- RepUp — the server may READ people's training data, never change it
--  - Coach (/api/coach) and the reminders job read workouts, runs, food,
--    plans, water, weight and settings with the server key (service_role)
--    to answer one signed-in person about their own data.
--  - These tables never had an explicit grant for service_role, so those
--    reads could fail and Coach would say "nothing logged".
--  - Read only: the app itself saves this data with the person's own login
--    (row level security), so the server gets SELECT and nothing else.
--    (The sign-up trigger that makes user_settings runs as the table owner,
--    so it is not affected.)
-- =====================================================================

grant select on
  public.workouts, public.runs, public.food_logs, public.food_goals, public.plans,
  public.water_days, public.body_weights, public.user_settings, public.exercises
  to service_role;

revoke insert, update, delete, truncate, references, trigger on
  public.workouts, public.runs, public.food_logs, public.food_goals, public.plans,
  public.water_days, public.body_weights, public.user_settings, public.exercises
  from service_role;

notify pgrst, 'reload schema';
