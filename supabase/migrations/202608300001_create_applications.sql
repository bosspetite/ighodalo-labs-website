create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  idempotency_key text not null unique,
  form_version text not null,
  path text not null check (path in ('founder', 'builder', 'community')),
  full_name text not null,
  email text not null,
  location text,
  links jsonb not null default '[]'::jsonb,
  attachment_path text,
  payload jsonb not null default '{}'::jsonb,
  consent_to_contact boolean not null check (consent_to_contact = true),
  consent_version text not null,
  consented_at timestamptz not null,
  source text not null,
  notification_status text not null default 'pending' check (notification_status in ('pending', 'sent', 'retry_pending', 'failed')),
  notification_attempts integer not null default 0 check (notification_attempts >= 0),
  notification_last_attempted_at timestamptz,
  notification_failure_code text
);

alter table public.applications enable row level security;
revoke all on table public.applications from anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('applications-private', 'applications-private', false, 10485760, array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- No public storage policies are created. The service role is used only by the server.
