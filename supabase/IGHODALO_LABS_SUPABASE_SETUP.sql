-- IGHODALO LABS — CONSOLIDATED SUPABASE SETUP
-- Paste this entire file into Supabase Dashboard > SQL Editor > New query.
-- Run it once against the intended project.

begin;

create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  idempotency_key text not null unique,
  form_version text not null,
  application_path text not null
    check (application_path in ('founder', 'builder', 'community')),

  full_name text not null,
  email text not null,
  location text,
  links jsonb not null default '[]'::jsonb,

  venture_description text,
  entry_state text,
  venture_context text,
  evidence_constraints_questions text,

  builder_capability text,
  builder_experience text,
  builder_availability text,
  builder_portfolio_links text,

  community_name text,
  community_contribution text,
  community_description text,

  attachment_path text,
  attachment_original_name text,
  attachment_mime_type text
    check (
      attachment_mime_type is null or attachment_mime_type in (
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      )
    ),
  attachment_size bigint
    check (attachment_size is null or (attachment_size > 0 and attachment_size <= 10485760)),

  consent_to_contact boolean not null
    check (consent_to_contact = true),
  consent_version text not null,
  consented_at timestamptz not null,

  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sent', 'failed')),
  notification_attempts integer not null default 0
    check (notification_attempts >= 0),
  notification_last_attempted_at timestamptz,
  notification_last_error text,
  notification_sent_at timestamptz,

  submission_status text not null default 'processing'
    check (submission_status in ('processing', 'received', 'attachment_failed', 'rejected')),

  source text not null default '/apply/start'
);

create or replace function public.set_applications_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists applications_set_updated_at on public.applications;

create trigger applications_set_updated_at
before update on public.applications
for each row
execute function public.set_applications_updated_at();

alter table public.applications enable row level security;

-- The browser roles receive no access to applicant records.
revoke all on table public.applications from anon, authenticated;
revoke execute on function public.set_applications_updated_at() from public, anon, authenticated;

-- Private attachment bucket. No public storage policies are created.
insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'application-attachments',
  'application-attachments',
  false,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

commit;

-- SAFE VERIFICATION: returns configuration details only, never applicant data.
select
  c.relrowsecurity as applications_rls_enabled,
  has_table_privilege('anon', 'public.applications', 'select') as anon_can_select,
  has_table_privilege('anon', 'public.applications', 'insert') as anon_can_insert,
  has_table_privilege('authenticated', 'public.applications', 'select') as authenticated_can_select,
  has_table_privilege('authenticated', 'public.applications', 'insert') as authenticated_can_insert
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public'
  and c.relname = 'applications';

select
  id,
  public,
  file_size_limit,
  allowed_mime_types
from storage.buckets
where id = 'application-attachments';
