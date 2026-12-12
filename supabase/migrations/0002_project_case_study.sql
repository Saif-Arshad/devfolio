-- ============================================================
-- Projects: structured case-study fields
-- Run this in Supabase Studio > SQL Editor (or via the Supabase CLI).
-- ============================================================

alter table public.projects
  add column if not exists role     text,
  add column if not exists category text,
  add column if not exists problem  text,
  add column if not exists approach text,
  add column if not exists outcome  text,
  add column if not exists features text[] not null default '{}';
