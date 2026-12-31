-- Recipe sharing ON/OFF (Phase 1 — DRAFT, Dec 31 2026). NOT RUN. Review and approve first.
--
-- sharing_enabled = true  → the recipe has a public page at a permanent address.
-- sharing_enabled = false → private (the default for every new recipe).
--
-- Starting state (approved plan):
--   • Recipes Bill deliberately published on the website start ON.
--   • Every other recipe — Bill's and customers' — starts OFF.
--     Bill switches his own on from a review list; nothing is switched on from page visits.
--   • Customers' existing /share and /r links keep working exactly as today during the
--     iPhone transition (no page reads this field yet).
--
-- This file only adds the field and sets the starting state. Nothing on the websites or in the
-- apps reads it until a separate, reviewed change. Safe to re-run.

alter table public.personal_recipes
  add column if not exists sharing_enabled boolean not null default false;

update public.personal_recipes
  set sharing_enabled = true
  where published = true
    and deleted_at is null
    and sharing_enabled = false;

-- Undo (only if asked): alter table public.personal_recipes drop column sharing_enabled;
