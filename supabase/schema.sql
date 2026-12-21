-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- One row per user holds that user's whole progress object as JSON.

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Row-level security: each signed-in user can only see and change their own row.
alter table public.progress enable row level security;

drop policy if exists "Read own progress" on public.progress;
create policy "Read own progress" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Insert own progress" on public.progress;
create policy "Insert own progress" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Update own progress" on public.progress;
create policy "Update own progress" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Private interview content (STAR answers, background, interviewer notes, pitch,
-- 30-60-90 plan). It never goes in the public repo: it's uploaded from the
-- laptop and only loads in the app after you sign in.
create table if not exists public.private_content (
  user_id    uuid not null references auth.users (id) on delete cascade,
  key        text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.private_content enable row level security;

drop policy if exists "Read own private content" on public.private_content;
create policy "Read own private content" on public.private_content
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Insert own private content" on public.private_content;
create policy "Insert own private content" on public.private_content
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Update own private content" on public.private_content;
create policy "Update own private content" on public.private_content
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Delete own private content" on public.private_content;
create policy "Delete own private content" on public.private_content
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Newer Supabase projects don't grant table access automatically. Signed-in
-- users get access (row-level security above still limits them to their own
-- rows). Signed-out visitors (anon) get none.
grant select, insert, update on public.progress to authenticated;
grant select, insert, update, delete on public.private_content to authenticated;
revoke all on public.progress from anon;
revoke all on public.private_content from anon;
