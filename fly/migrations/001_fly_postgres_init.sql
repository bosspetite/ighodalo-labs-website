-- IGHODALO LABS: FLY POSTGRES CANONICAL SCHEMA
-- Standalone PostgreSQL migration for Fly.io (ighodalo-labs org).
-- Safe to re-run (idempotent).

begin;

create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  idempotency_key text not null unique,
  submission_fingerprint text,
  form_version text not null,
  intake_mode text,
  application_path text not null,
  source text not null default '/apply/start',

  reference_number bigint,
  reference text,

  full_name text not null,
  email text not null,
  location text,
  organisation text,
  links jsonb not null default '[]'::jsonb,

  venture_description text,
  entry_state text,
  venture_context text,
  evidence_constraints_questions text,

  builder_capability text,
  builder_experience text,
  builder_availability text,
  builder_portfolio_links text,
  builder_sprint_available boolean,

  community_name text,
  community_contribution text,
  community_description text,

  contact_topic text,
  contact_message text,

  pod_project_type text,
  pod_budget_range text,
  pod_overview text,

  attachment_path text,
  attachment_original_name text,
  attachment_mime_type text,
  attachment_size bigint
    check (attachment_size is null or (attachment_size > 0 and attachment_size <= 10485760)),

  consent_to_contact boolean not null check (consent_to_contact = true),
  consent_version text not null,
  consented_at timestamptz not null,

  submission_status text not null default 'processing',

  review_status text not null default 'new',
  review_owner text,
  reviewed_at timestamptz,
  status_changed_at timestamptz,
  next_step text,
  internal_notes text,

  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sent', 'failed')),
  notification_attempts integer not null default 0 check (notification_attempts >= 0),
  notification_last_attempted_at timestamptz,
  notification_last_error text,
  notification_sent_at timestamptz,

  acknowledgement_status text not null default 'pending'
    check (acknowledgement_status in ('pending', 'sent', 'failed', 'not_sent')),
  acknowledgement_attempts integer not null default 0 check (acknowledgement_attempts >= 0),
  acknowledgement_last_attempted_at timestamptz,
  acknowledgement_last_error text,
  acknowledgement_sent_at timestamptz
);

alter table public.applications add column if not exists intake_mode text;
alter table public.applications add column if not exists builder_sprint_available boolean;
alter table public.applications add column if not exists pod_project_type text;
alter table public.applications add column if not exists pod_budget_range text;
alter table public.applications add column if not exists pod_overview text;

alter table public.applications drop constraint if exists applications_application_path_check;
alter table public.applications add constraint applications_application_path_check
  check (application_path in ('founder', 'builder', 'community', 'contact', 'pod'));

alter table public.applications drop constraint if exists applications_submission_status_check;
alter table public.applications add constraint applications_submission_status_check
  check (submission_status in ('processing', 'received', 'attachment_failed', 'rejected', 'failed'));

alter table public.applications drop constraint if exists applications_review_status_check;
alter table public.applications add constraint applications_review_status_check
  check (review_status in ('new', 'in_review', 'contacted', 'progressed', 'declined', 'archived'));

alter table public.applications drop constraint if exists applications_attachment_mime_check;
alter table public.applications add constraint applications_attachment_mime_check
  check (attachment_mime_type is null or attachment_mime_type in (
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png',
    'image/jpeg',
    'image/webp'
  ));

-- Updated_at trigger
create or replace function public.set_applications_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at
before update on public.applications
for each row execute function public.set_applications_updated_at();

-- Reference generator: ILF (Founder), ILB (Builder), ILC (Community), ILQ (Contact), ILP (Builder Pod)
create sequence if not exists public.applications_reference_seq;
create unique index if not exists applications_reference_key on public.applications (reference);

create or replace function public.set_applications_reference()
returns trigger
language plpgsql
as $$
begin
  if new.reference_number is null then
    new.reference_number := nextval('public.applications_reference_seq');
  end if;
  new.reference := case new.application_path
    when 'founder' then 'ILF'
    when 'builder' then 'ILB'
    when 'community' then 'ILC'
    when 'contact' then 'ILQ'
    when 'pod' then 'ILP'
    else 'ILX'
  end || '-' || lpad(new.reference_number::text, 6, '0');
  return new;
end;
$$;

drop trigger if exists applications_set_reference on public.applications;
create trigger applications_set_reference
before insert on public.applications
for each row execute function public.set_applications_reference();

create index if not exists applications_review_queue_idx on public.applications (review_status, created_at desc);

-- Status audit trail
create table if not exists public.application_status_events (
  id bigint generated always as identity primary key,
  application_id uuid not null references public.applications (id) on delete cascade,
  reference text,
  from_status text,
  to_status text not null,
  from_owner text,
  to_owner text,
  changed_by text,
  next_step text,
  db_role text not null default session_user,
  created_at timestamptz not null default now()
);

create index if not exists application_status_events_application_idx
  on public.application_status_events (application_id, created_at desc);

-- Operational views
create or replace view public.intake_inbox as
select
  reference,
  application_path,
  review_status,
  review_owner,
  full_name,
  email,
  organisation,
  pod_project_type,
  pod_budget_range,
  builder_capability,
  builder_sprint_available,
  entry_state,
  notification_status,
  acknowledgement_status,
  created_at
from public.applications
where review_status not in ('declined', 'archived')
order by created_at desc;

create or replace view public.intake_attention as
select
  reference,
  application_path,
  full_name,
  email,
  submission_status,
  notification_status,
  notification_last_error,
  acknowledgement_status,
  acknowledgement_last_error,
  created_at
from public.applications
where submission_status <> 'received'
   or notification_status <> 'sent'
   or acknowledgement_status not in ('sent', 'not_sent')
order by created_at desc;

commit;
