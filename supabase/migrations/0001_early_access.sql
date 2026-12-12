-- Kloyya early-access waitlist
-- Run this in the Supabase SQL editor before enabling the form.
--
-- Security model:
--   * The website uses the public anon key.
--   * Anonymous visitors may INSERT only.
--   * RLS has no SELECT/UPDATE/DELETE policy, so the public key cannot read,
--     modify or delete submissions.
--   * Use the Supabase dashboard (or a trusted server with the service-role
--     key) to review submissions.

create extension if not exists pgcrypto;

create table if not exists public.early_access (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  work_email text not null,
  business_name text not null,
  service_type text not null,
  employees text not null,
  plan text,
  source text not null default 'website'
);

create unique index if not exists early_access_work_email_key
  on public.early_access (lower(work_email));

alter table public.early_access enable row level security;

-- The public form may create a submission, but not read the table.
drop policy if exists "Public early-access inserts" on public.early_access;
create policy "Public early-access inserts"
  on public.early_access
  for insert
  to anon, authenticated
  with check (true);

revoke all on table public.early_access from anon, authenticated;
grant insert on table public.early_access to anon, authenticated;
grant all on table public.early_access to service_role;

comment on table public.early_access is
  'Early-access waitlist submissions. Public clients may insert only.';
