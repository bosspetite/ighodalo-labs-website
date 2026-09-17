-- IGHODALO LABS: CANONICAL FRESH INSTALL SCHEMA (Milestone 2)
--
-- Use this file ONLY to create a brand new Supabase project (for example a
-- Preview project). Paste it into Supabase Dashboard > SQL Editor > New query and
-- run it once.
--
-- For an EXISTING project, do not run this file. Run supabase/VERIFY_SCHEMA.sql,
-- review the output, then apply supabase/migrations/202609170004_milestone2_intake_operations.sql.
--
-- Generated from the Milestone 2 migration so the two cannot drift. If the
-- migration changes, regenerate this file.

begin;

create extension if not exists pgcrypto;

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  idempotency_key text not null unique,
  submission_fingerprint text,
  form_version text not null,
  application_path text not null,
  source text not null default '/apply/start',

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

  community_name text,
  community_contribution text,
  community_description text,

  contact_topic text,
  contact_message text,

  attachment_path text,
  attachment_original_name text,
  attachment_mime_type text,
  attachment_size bigint
    check (attachment_size is null or (attachment_size > 0 and attachment_size <= 10485760)),

  consent_to_contact boolean not null check (consent_to_contact = true),
  consent_version text not null,
  consented_at timestamptz not null,

  submission_status text not null default 'processing',

  notification_status text not null default 'pending'
    check (notification_status in ('pending', 'sent', 'failed')),
  notification_attempts integer not null default 0 check (notification_attempts >= 0),
  notification_last_attempted_at timestamptz,
  notification_last_error text,
  notification_sent_at timestamptz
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
for each row execute function public.set_applications_updated_at();

revoke execute on function public.set_applications_updated_at() from public, anon, authenticated;

-- Everything below is the Milestone 2 migration body.

-- 1. Contact enquiries share the intake table ---------------------------------

alter table public.applications add column if not exists organisation text;
alter table public.applications add column if not exists contact_topic text;
alter table public.applications add column if not exists contact_message text;
alter table public.applications add column if not exists submission_fingerprint text;
alter table public.applications add column if not exists notification_last_attempted_at timestamptz;

alter table public.applications drop constraint if exists applications_application_path_check;
alter table public.applications add constraint applications_application_path_check
  check (application_path in ('founder', 'builder', 'community', 'contact'));

-- Superset of every value earlier schema versions allowed, so existing rows stay valid.
alter table public.applications drop constraint if exists applications_submission_status_check;
alter table public.applications add constraint applications_submission_status_check
  check (submission_status in ('processing', 'received', 'attachment_failed', 'rejected', 'failed'));

-- 2. Attachments: every type the website accepts --------------------------------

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

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'application-attachments',
  'application-attachments',
  false,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png',
    'image/jpeg',
    'image/webp'
  ]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- 3. Human readable reference ---------------------------------------------------
-- Format: ILF (Founder), ILB (Builder), ILC (Community / Partner), ILQ (Contact)
-- followed by a zero padded serial, for example ILF-000042.

create sequence if not exists public.applications_reference_seq;
alter table public.applications add column if not exists reference_number bigint;
alter table public.applications add column if not exists reference text;

-- Backfill existing rows in submission order.
with ordered as (
  select id from public.applications where reference_number is null order by created_at, id
)
update public.applications a
set reference_number = nextval('public.applications_reference_seq')
from ordered
where a.id = ordered.id;

update public.applications
set reference = case application_path when 'founder' then 'ILF' when 'builder' then 'ILB' when 'community' then 'ILC' when 'contact' then 'ILQ' else 'ILX' end
  || '-' || lpad(reference_number::text, 6, '0')
where reference is null and reference_number is not null;

create unique index if not exists applications_reference_key on public.applications (reference);

-- security definer so the server role does not need direct sequence privileges.
-- Execution is revoked from every API role below; only the trigger calls it.
create or replace function public.set_applications_reference()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.reference_number is null then
    new.reference_number := nextval('public.applications_reference_seq');
  end if;
  new.reference := case new.application_path when 'founder' then 'ILF' when 'builder' then 'ILB' when 'community' then 'ILC' when 'contact' then 'ILQ' else 'ILX' end
    || '-' || lpad(new.reference_number::text, 6, '0');
  return new;
end;
$$;

drop trigger if exists applications_set_reference on public.applications;
create trigger applications_set_reference
before insert on public.applications
for each row execute function public.set_applications_reference();

-- 4. Review lifecycle -----------------------------------------------------------

alter table public.applications add column if not exists review_status text not null default 'new';
alter table public.applications add column if not exists review_owner text;
alter table public.applications add column if not exists reviewed_at timestamptz;
alter table public.applications add column if not exists status_changed_at timestamptz;
alter table public.applications add column if not exists next_step text;
alter table public.applications add column if not exists internal_notes text;

alter table public.applications drop constraint if exists applications_review_status_check;
alter table public.applications add constraint applications_review_status_check
  check (review_status in ('new', 'in_review', 'contacted', 'progressed', 'declined', 'archived'));

-- 5. Applicant acknowledgement state ---------------------------------------------
-- 'not_sent' only marks rows submitted before acknowledgements existed.

alter table public.applications add column if not exists acknowledgement_status text not null default 'pending';
alter table public.applications add column if not exists acknowledgement_attempts integer not null default 0;
alter table public.applications add column if not exists acknowledgement_last_attempted_at timestamptz;
alter table public.applications add column if not exists acknowledgement_last_error text;
alter table public.applications add column if not exists acknowledgement_sent_at timestamptz;

update public.applications
set acknowledgement_status = 'not_sent'
where acknowledgement_status = 'pending' and acknowledgement_attempts = 0 and created_at < now() - interval '1 hour'
  and form_version is distinct from 'milestone-2-v1';

alter table public.applications drop constraint if exists applications_acknowledgement_status_check;
alter table public.applications add constraint applications_acknowledgement_status_check
  check (acknowledgement_status in ('pending', 'sent', 'failed', 'not_sent'));

create index if not exists applications_review_queue_idx on public.applications (review_status, created_at desc);

-- 6. Status history ---------------------------------------------------------------
-- Every change to review_status or review_owner is recorded, including edits made
-- in the Supabase Table Editor. changed_by is the review_owner at the time of the
-- change, db_role is the database login role that made the edit.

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

create index if not exists application_status_events_application_idx on public.application_status_events (application_id, created_at desc);

create or replace function public.stamp_application_review()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.review_status is distinct from old.review_status then
    new.status_changed_at := now();
    if old.review_status = 'new' and new.reviewed_at is null then
      new.reviewed_at := now();
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists applications_stamp_review on public.applications;
create trigger applications_stamp_review
before update of review_status on public.applications
for each row execute function public.stamp_application_review();

create or replace function public.log_application_status_event()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.application_status_events (application_id, reference, from_status, to_status, from_owner, to_owner, changed_by, next_step)
  values (new.id, new.reference, old.review_status, new.review_status, old.review_owner, new.review_owner, new.review_owner, new.next_step);
  return new;
end;
$$;

drop trigger if exists applications_log_status_event on public.applications;
create trigger applications_log_status_event
after update of review_status, review_owner on public.applications
for each row
when (old.review_status is distinct from new.review_status or old.review_owner is distinct from new.review_owner)
execute function public.log_application_status_event();

-- 7. Operational views ------------------------------------------------------------

create or replace view public.intake_inbox
with (security_invoker = true)
as
select
  a.reference,
  case a.application_path
    when 'founder' then 'Founder'
    when 'builder' then 'Builder'
    when 'community' then 'Community / Partner'
    when 'contact' then 'Contact enquiry'
  end as pathway,
  a.full_name,
  a.email,
  coalesce(a.organisation, a.community_name) as organisation,
  a.created_at as submitted_at,
  floor(extract(epoch from (now() - a.created_at)) / 86400)::int as days_waiting,
  a.review_status,
  a.review_owner,
  a.next_step,
  a.status_changed_at,
  left(coalesce(a.venture_description, a.community_description, a.contact_message, concat_ws(', ', a.builder_capability, a.builder_experience, a.builder_availability)), 160) as summary,
  a.attachment_path is not null as has_attachment,
  a.notification_status,
  a.acknowledgement_status,
  a.id
from public.applications a
where a.submission_status = 'received'
  and a.review_status in ('new', 'in_review', 'contacted')
order by a.created_at desc;

create or replace view public.intake_register
with (security_invoker = true)
as
select
  a.reference,
  case a.application_path
    when 'founder' then 'Founder'
    when 'builder' then 'Builder'
    when 'community' then 'Community / Partner'
    when 'contact' then 'Contact enquiry'
  end as pathway,
  a.full_name,
  a.email,
  coalesce(a.organisation, a.community_name) as organisation,
  a.created_at as submitted_at,
  a.review_status,
  a.review_owner,
  a.reviewed_at,
  a.next_step,
  a.submission_status,
  a.id
from public.applications a
order by a.created_at desc;

create or replace view public.intake_attention
with (security_invoker = true)
as
select
  a.reference,
  a.application_path as pathway,
  a.full_name,
  a.email,
  a.created_at as submitted_at,
  case
    when a.submission_status = 'attachment_failed' then 'Attachment upload failed. The applicant saw an error and may have resubmitted.'
    when a.submission_status = 'processing' then 'Submission did not finish processing.'
    when a.notification_status = 'failed' then 'Labs notification email failed: ' || coalesce(a.notification_last_error, 'unknown error')
    when a.acknowledgement_status = 'failed' then 'Applicant acknowledgement email failed: ' || coalesce(a.acknowledgement_last_error, 'unknown error')
    when a.notification_status = 'pending' then 'Labs notification email was never attempted.'
    when a.acknowledgement_status = 'pending' then 'Applicant acknowledgement email was never attempted.'
    when a.review_status = 'new' then 'Still new after 5 days.'
    when a.review_status in ('in_review', 'contacted') then 'No status change for 14 days.'
  end as attention_reason,
  a.review_status,
  a.review_owner,
  a.id
from public.applications a
where (a.submission_status in ('attachment_failed', 'processing') and a.created_at < now() - interval '15 minutes')
   or a.notification_status = 'failed'
   or a.acknowledgement_status = 'failed'
   or (a.submission_status = 'received' and a.notification_status = 'pending' and a.created_at < now() - interval '15 minutes')
   or (a.submission_status = 'received' and a.acknowledgement_status = 'pending' and a.created_at < now() - interval '15 minutes')
   or (a.submission_status = 'received' and a.review_status = 'new' and a.created_at < now() - interval '5 days')
   or (a.submission_status = 'received' and a.review_status in ('in_review', 'contacted') and coalesce(a.status_changed_at, a.created_at) < now() - interval '14 days')
order by a.created_at;

-- 8. Access: browser roles never see intake data -----------------------------------

alter table public.applications enable row level security;
alter table public.application_status_events enable row level security;
revoke all on table public.applications from anon, authenticated;
revoke all on table public.application_status_events from anon, authenticated;
revoke all on table public.intake_inbox, public.intake_register, public.intake_attention from anon, authenticated;
revoke all on sequence public.applications_reference_seq from anon, authenticated;
revoke execute on function public.set_applications_reference() from public, anon, authenticated;
revoke execute on function public.stamp_application_review() from public, anon, authenticated;
revoke execute on function public.log_application_status_event() from public, anon, authenticated;

commit;

-- SAFE VERIFICATION: configuration only, never applicant data.
select
  c.relrowsecurity as applications_rls_enabled,
  has_table_privilege('anon', 'public.applications', 'select') as anon_can_select,
  has_table_privilege('authenticated', 'public.applications', 'select') as authenticated_can_select,
  has_table_privilege('anon', 'public.intake_inbox', 'select') as anon_can_select_inbox
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname = 'applications';

select id, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'application-attachments';
