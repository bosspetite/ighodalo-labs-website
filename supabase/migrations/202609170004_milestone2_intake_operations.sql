-- Milestone 2: operational intake.
--
-- Written against the VERIFIED live state of ighodalo-labs-production, captured
-- with supabase/VERIFY_SCHEMA.sql. The live verification, not this repository's
-- migration history, is the source of truth for what already exists.
--
-- Verified live facts this migration relies on:
--   * public.applications exists with the pre Milestone 2 schema, 15 rows.
--   * RLS is enabled. anon and authenticated hold no table privileges.
--     service_role holds the expected access.
--   * The live application_path check allows founder, builder and community only.
--   * public.set_applications_updated_at and its trigger applications_set_updated_at
--     exist and are correct. This migration does not touch either.
--   * Storage bucket application-attachments already exists, is private, has a
--     10485760 byte limit and already allows PDF, DOC, DOCX, PNG, JPEG and WEBP.
--     It holds 4 objects. This migration makes NO storage changes. It only reads
--     storage.buckets to confirm the configuration and reports any drift.
--
-- Guarantees:
--   * Additive only. No column, table, view, bucket, object or row is dropped.
--   * Historical notification_status and notification_last_error values are left
--     exactly as they are. Failed historical notifications are not retried or
--     rewritten here, they are surfaced through public.intake_attention.
--   * Re-runnable. Running it twice produces the same end state.
--
-- Everything runs in one transaction. Any failure leaves production unchanged.

begin;

-- 0. Preflight. Abort with a readable message rather than a constraint error.

do $$
declare
  offending text;
begin
  if to_regclass('public.applications') is null then
    raise exception 'public.applications does not exist. Run the earlier migrations first.';
  end if;

  select string_agg(distinct coalesce(application_path, '(null)'), ', ')
    into offending
  from public.applications
  where application_path is null
     or application_path not in ('founder', 'builder', 'community', 'contact');
  if offending is not null then
    raise exception 'Existing rows carry an application_path outside the approved set: %', offending;
  end if;

  select string_agg(distinct coalesce(submission_status, '(null)'), ', ')
    into offending
  from public.applications
  where submission_status is null
     or submission_status not in ('processing', 'received', 'attachment_failed', 'rejected', 'failed');
  if offending is not null then
    raise exception 'Existing rows carry a submission_status outside the approved set: %', offending;
  end if;

  select string_agg(distinct attachment_mime_type, ', ')
    into offending
  from public.applications
  where attachment_mime_type is not null
    and attachment_mime_type not in (
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/png',
      'image/jpeg',
      'image/webp'
    );
  if offending is not null then
    raise exception 'Existing rows carry an attachment MIME type outside the bucket configuration: %', offending;
  end if;
end $$;

-- 1. Columns the intake code writes.
--    Every add is conditional, so columns already present keep their data.
--    form_version, source and notification_last_attempted_at belong to the base
--    schema and are re-asserted here only because live schemas have drifted from
--    the migration history before.

alter table public.applications add column if not exists form_version text;
alter table public.applications add column if not exists source text;
alter table public.applications add column if not exists notification_last_attempted_at timestamptz;
alter table public.applications add column if not exists organisation text;
alter table public.applications add column if not exists contact_topic text;
alter table public.applications add column if not exists contact_message text;
alter table public.applications add column if not exists submission_fingerprint text;

-- 2. Pathway and status vocabularies.
--    The live check constraints may carry any name, including the original
--    applications_path_check from the first migration. Constraints are located by
--    the column they constrain, not by an assumed name, so no stale constraint can
--    survive and silently reject the contact pathway.

create or replace function pg_temp.drop_column_checks(target_column text)
returns void
language plpgsql
as $$
declare
  target_attnum smallint;
  doomed record;
begin
  select attnum into target_attnum
  from pg_attribute
  where attrelid = 'public.applications'::regclass
    and attname = target_column
    and not attisdropped;
  if target_attnum is null then
    return;
  end if;
  for doomed in
    select con.conname
    from pg_constraint con
    where con.conrelid = 'public.applications'::regclass
      and con.contype = 'c'
      and con.conkey = array[target_attnum]::smallint[]
  loop
    execute format('alter table public.applications drop constraint %I', doomed.conname);
  end loop;
end $$;

select pg_temp.drop_column_checks('application_path');
alter table public.applications add constraint applications_application_path_check
  check (application_path in ('founder', 'builder', 'community', 'contact'));

-- Superset of every value earlier schema versions allowed, so existing rows stay valid.
select pg_temp.drop_column_checks('submission_status');
alter table public.applications add constraint applications_submission_status_check
  check (submission_status in ('processing', 'received', 'attachment_failed', 'rejected', 'failed'));

-- 3. Attachment validation reconciled with the live bucket.
--    The database check is widened to match what application-attachments already
--    accepts. The bucket itself is only read, never written.

select pg_temp.drop_column_checks('attachment_mime_type');
alter table public.applications add constraint applications_attachment_mime_check
  check (attachment_mime_type is null or attachment_mime_type in (
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png',
    'image/jpeg',
    'image/webp'
  ));

do $$
declare
  bucket record;
  required_types text[] := array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/png',
    'image/jpeg',
    'image/webp'
  ];
begin
  select id, public, file_size_limit, allowed_mime_types
    into bucket
  from storage.buckets
  where id = 'application-attachments';

  if not found then
    raise exception 'Storage bucket application-attachments is missing. Create it in the Dashboard as a PRIVATE bucket, 10485760 byte limit, before applying this migration. This migration never creates or replaces buckets.';
  end if;

  if bucket.public then
    raise warning 'Storage bucket application-attachments is PUBLIC. It must be private. Fix this in the Dashboard. No storage change is made here.';
  end if;
  if bucket.file_size_limit is distinct from 10485760 then
    raise warning 'Storage bucket application-attachments has file_size_limit %, the intake expects 10485760. No storage change is made here.', coalesce(bucket.file_size_limit::text, 'none');
  end if;
  if bucket.allowed_mime_types is null or not (bucket.allowed_mime_types @> required_types) then
    raise warning 'Storage bucket application-attachments does not allow every accepted type. Allowed: %. Expected to include: %. No storage change is made here.',
      coalesce(array_to_string(bucket.allowed_mime_types, ', '), 'any'),
      array_to_string(required_types, ', ');
  end if;
end $$;

-- 4. Human readable reference.
--    Format: ILF Founder, ILB Builder, ILC Community or Partner, ILQ Contact,
--    followed by a zero padded serial, for example ILF-000042.

create sequence if not exists public.applications_reference_seq;
alter table public.applications add column if not exists reference_number bigint;
alter table public.applications add column if not exists reference text;

-- Backfill in submission order, then advance the sequence past the highest number
-- issued. row_number gives a deterministic order, which a bare nextval in an
-- UPDATE does not. Rows that already hold a reference_number are left alone, so a
-- second run is a no-op.
do $$
declare
  highest bigint;
begin
  select coalesce(max(reference_number), 0) into highest from public.applications;

  update public.applications a
  set reference_number = highest + ordered.rn
  from (
    select id, row_number() over (order by created_at, id) as rn
    from public.applications
    where reference_number is null
  ) ordered
  where a.id = ordered.id;

  select coalesce(max(reference_number), 0) into highest from public.applications;
  if highest > 0 then
    perform setval('public.applications_reference_seq', highest, true);
  end if;
end $$;

update public.applications
set reference = case application_path
      when 'founder' then 'ILF'
      when 'builder' then 'ILB'
      when 'community' then 'ILC'
      when 'contact' then 'ILQ'
      else 'ILX'
    end || '-' || lpad(reference_number::text, 6, '0')
where reference is null and reference_number is not null;

create unique index if not exists applications_reference_key on public.applications (reference);

-- security definer so the server role never needs direct sequence privileges.
-- Execution is revoked from every API role below. Only the trigger calls it.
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
  if new.reference is null then
    new.reference := case new.application_path
        when 'founder' then 'ILF'
        when 'builder' then 'ILB'
        when 'community' then 'ILC'
        when 'contact' then 'ILQ'
        else 'ILX'
      end || '-' || lpad(new.reference_number::text, 6, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists applications_set_reference on public.applications;
create trigger applications_set_reference
before insert on public.applications
for each row execute function public.set_applications_reference();

-- 5. Review lifecycle.
--    Existing rows take review_status 'new', which is accurate: none has been
--    reviewed. No original application answer is touched.

alter table public.applications add column if not exists review_status text not null default 'new';
alter table public.applications add column if not exists review_owner text;
alter table public.applications add column if not exists reviewed_at timestamptz;
alter table public.applications add column if not exists status_changed_at timestamptz;
alter table public.applications add column if not exists next_step text;
alter table public.applications add column if not exists internal_notes text;

select pg_temp.drop_column_checks('review_status');
alter table public.applications add constraint applications_review_status_check
  check (review_status in ('new', 'in_review', 'contacted', 'progressed', 'declined', 'archived'));

create index if not exists applications_review_queue_idx
  on public.applications (review_status, created_at desc);

-- 6. Applicant acknowledgement state.
--    Rows that predate acknowledgements are marked 'not_sent' once, at the moment
--    the column is first created, so no historical applicant is ever emailed by a
--    later retry. The marking is keyed on the column not existing yet rather than
--    on a time window, so a second run cannot reclassify live submissions.

do $$
declare
  first_run boolean;
begin
  first_run := not exists (
    select 1 from pg_attribute
    where attrelid = 'public.applications'::regclass
      and attname = 'acknowledgement_status'
      and not attisdropped
  );

  alter table public.applications add column if not exists acknowledgement_status text not null default 'pending';
  alter table public.applications add column if not exists acknowledgement_attempts integer not null default 0;
  alter table public.applications add column if not exists acknowledgement_last_attempted_at timestamptz;
  alter table public.applications add column if not exists acknowledgement_last_error text;
  alter table public.applications add column if not exists acknowledgement_sent_at timestamptz;

  if first_run then
    update public.applications set acknowledgement_status = 'not_sent';
  end if;
end $$;

select pg_temp.drop_column_checks('acknowledgement_status');
alter table public.applications add constraint applications_acknowledgement_status_check
  check (acknowledgement_status in ('pending', 'sent', 'failed', 'not_sent'));

-- 7. Status history.
--    Every change to review_status or review_owner is recorded, including edits
--    made by hand in the Supabase Table Editor. changed_by is the review_owner at
--    the time of the change. db_role is the database login role that made it.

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
  insert into public.application_status_events (
    application_id, reference, from_status, to_status, from_owner, to_owner, changed_by, next_step
  )
  values (
    new.id, new.reference, old.review_status, new.review_status,
    old.review_owner, new.review_owner, new.review_owner, new.next_step
  );
  return new;
end;
$$;

drop trigger if exists applications_log_status_event on public.applications;
create trigger applications_log_status_event
after update of review_status, review_owner on public.applications
for each row
when (old.review_status is distinct from new.review_status
   or old.review_owner is distinct from new.review_owner)
execute function public.log_application_status_event();

-- 8. Operational views for the Supabase Dashboard.
--    There is no custom admin application. Review happens in the Table Editor,
--    with these three views as the working surface. security_invoker keeps them
--    bound to the privileges of whoever queries them, so a view can never widen
--    access to the intake table.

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
  left(coalesce(
    a.venture_description,
    a.community_description,
    a.contact_message,
    concat_ws(', ', a.builder_capability, a.builder_experience, a.builder_availability)
  ), 160) as summary,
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
  case a.application_path
    when 'founder' then 'Founder'
    when 'builder' then 'Builder'
    when 'community' then 'Community / Partner'
    when 'contact' then 'Contact enquiry'
  end as pathway,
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

comment on view public.intake_inbox is 'Working queue. Open submissions that still need a decision, newest first.';
comment on view public.intake_register is 'Full register of every submission, including closed and failed ones.';
comment on view public.intake_attention is 'Anything stuck: failed uploads, failed or unattempted emails, and stale reviews.';
comment on column public.applications.review_status is 'new, in_review, contacted, progressed, declined, archived. Edit this in the Table Editor. Changes are logged to application_status_events.';
comment on column public.applications.review_owner is 'Who at Labs owns this submission. Free text, set in the Table Editor.';
comment on column public.applications.next_step is 'The one action agreed for this submission. Shown in intake_inbox.';
comment on column public.applications.internal_notes is 'Internal only. Never shown to the applicant and never sent by email.';
comment on column public.applications.reference is 'Human readable reference given to the applicant, for example ILF-000042.';
comment on column public.applications.acknowledgement_status is 'pending, sent, failed, or not_sent for rows that predate acknowledgement emails.';

-- 9. Access. Browser roles never reach intake data.
--    Supabase default privileges grant new tables and views in public to anon and
--    authenticated, so every new object is revoked explicitly. service_role stays
--    the only path, and it is the server side key alone that uses it.

alter table public.applications enable row level security;
alter table public.application_status_events enable row level security;

revoke all on table public.applications from anon, authenticated;
revoke all on table public.application_status_events from anon, authenticated;
revoke all on table public.intake_inbox from anon, authenticated;
revoke all on table public.intake_register from anon, authenticated;
revoke all on table public.intake_attention from anon, authenticated;
revoke all on sequence public.applications_reference_seq from anon, authenticated;

revoke execute on function public.set_applications_reference() from public, anon, authenticated;
revoke execute on function public.stamp_application_review() from public, anon, authenticated;
revoke execute on function public.log_application_status_event() from public, anon, authenticated;

grant select, insert, update, delete on table public.applications to service_role;
grant select, insert, update, delete on table public.application_status_events to service_role;
grant select on table public.intake_inbox to service_role;
grant select on table public.intake_register to service_role;
grant select on table public.intake_attention to service_role;

-- No RLS policy is created for anon or authenticated on any of these objects, and
-- no storage policy is created. RLS with no policy denies every browser role.

commit;
