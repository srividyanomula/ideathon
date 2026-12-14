-- =============================================================================
-- IDEATHON 2026 – Dynamic Winner Management System (Supabase Schema & RLS)
-- =============================================================================

-- 1. Authorized Admins Allowlist
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create policy "Admins can view their own admin record"
  on public.admin_users
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 2. Winners Table (supports Draft + Published workflow)
create table if not exists public.ideathon_winners (
  position smallint primary key check (position in (1, 2, 3)),
  published_data jsonb,
  draft_data jsonb not null,
  is_published boolean not null default false,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);

alter table public.ideathon_winners enable row level security;

-- Public read policy: anyone can read published winner rows
create policy "Public can read published winners"
  on public.ideathon_winners
  for select
  to anon, authenticated
  using (is_published = true and published_data is not null);

-- Admin read policy: authorized admins can read all rows (including drafts)
create policy "Admins can read all winner drafts"
  on public.ideathon_winners
  for select
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

-- Admin write policies: only authorized admins can insert or update
create policy "Admins can insert winners"
  on public.ideathon_winners
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

create policy "Admins can update winners"
  on public.ideathon_winners
  for update
  to authenticated
  using (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

-- 3. Storage Bucket for Project Images (Optional)
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

create policy "Public can view project images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'project-images');

create policy "Admins can upload project images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'project-images'
    and exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );

create policy "Admins can update project images"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'project-images'
    and exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  )
  with check (
    bucket_id = 'project-images'
    and exists (
      select 1 from public.admin_users au
      where au.user_id = (select auth.uid())
    )
  );
