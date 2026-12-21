-- 004_featured_tip_order.sql  (Website admin — Featured Tip Order, Dec 2026)
--
-- Run once in the Supabase SQL editor (project epgtahifcphwjifxmxst).
-- Idempotent: safe to re-run. Changes no existing data.
--
-- WHAT IT DOES
--   1. Adds one column to notes (Chef Jen tips): web_featured_rank (1, 2, 3 …).
--      Empty (null) = not featured. The website admin sets it; the Cooking Tips page
--      (mycompanionapps.com/tips) shows the first 6 featured tips, in this order.
--   2. Extends the existing publishing guard so only the website admin can set it on tips too —
--      the app and app users can never change it (same rule as published / web_slug /
--      web_collection / the recipe featured order). Everything else in the guard is unchanged.

begin;

-- ── 1. Column ──────────────────────────────────────────────────────────
alter table public.notes
  add column if not exists web_featured_rank integer;

alter table public.notes
  drop constraint if exists notes_web_featured_rank_check;
alter table public.notes
  add constraint notes_web_featured_rank_check
  check (web_featured_rank is null or web_featured_rank >= 1);

-- ── 2. Guard (same as 003, plus web_featured_rank on notes) ───────────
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
      new.web_featured_rank := null;
      if tg_table_name = 'personal_recipes' then
        new.web_collection := null;
      end if;
    else
      new.published := old.published;
      new.web_slug := old.web_slug;
      new.web_featured_rank := old.web_featured_rank;
      if tg_table_name = 'personal_recipes' then
        new.web_collection := old.web_collection;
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

-- Check: should show one row for each table (notes is the new one).
select table_name, column_name
from information_schema.columns
where table_schema = 'public' and column_name = 'web_featured_rank'
order by table_name;
