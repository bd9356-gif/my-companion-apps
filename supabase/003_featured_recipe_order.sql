-- 003_featured_recipe_order.sql  (Website admin — Featured Recipe Order, Dec 2026)
--
-- Run once in the Supabase SQL editor (project epgtahifcphwjifxmxst).
-- Idempotent: safe to re-run. Changes no existing data.
--
-- WHAT IT DOES
--   1. Adds one column to personal_recipes: web_featured_rank (1, 2, 3 …).
--      Empty (null) = not featured. The website admin sets it; the Recipe Collection
--      shows featured recipes first, in this order.
--   2. Extends the existing publishing guard so only the website admin can set it —
--      the app and app users can never change it (same rule as published / web_slug /
--      web_collection). Everything else in the guard is unchanged.

begin;

-- ── 1. Column ──────────────────────────────────────────────────────────
alter table public.personal_recipes
  add column if not exists web_featured_rank integer;

alter table public.personal_recipes
  drop constraint if exists personal_recipes_web_featured_rank_check;
alter table public.personal_recipes
  add constraint personal_recipes_web_featured_rank_check
  check (web_featured_rank is null or web_featured_rank >= 1);

-- ── 2. Guard (same as 001, plus web_featured_rank) ─────────────────────
create or replace function public.guard_web_publishing()
returns trigger
language plpgsql
as $$
declare
  r text := coalesce(auth.role(), '');
begin
  -- App users can never publish, re-address, re-collection or feature anything.
  if r in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      new.published := false;
      new.web_slug := null;
      if tg_table_name = 'personal_recipes' then
        new.web_collection := null;
        new.web_featured_rank := null;
      end if;
    else
      new.published := old.published;
      new.web_slug := old.web_slug;
      if tg_table_name = 'personal_recipes' then
        new.web_collection := old.web_collection;
        new.web_featured_rank := old.web_featured_rank;
      end if;
    end if;
  end if;

  -- A public address, once assigned, is permanent (admin included).
  -- Only a manual fix in the SQL editor (r = '') can change it.
  if tg_op = 'UPDATE' and r <> '' and old.web_slug is not null
     and new.web_slug is distinct from old.web_slug then
    new.web_slug := old.web_slug;
  end if;

  return new;
end
$$;

commit;

-- Check: should list the new column (no rows are featured yet).
select column_name, data_type
from information_schema.columns
where table_schema = 'public' and table_name = 'personal_recipes' and column_name = 'web_featured_rank';
