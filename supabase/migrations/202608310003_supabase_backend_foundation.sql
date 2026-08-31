create extension if not exists pgcrypto;

do $$
begin
  if exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'applications'
      and column_name = 'path'
  ) and not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'applications'
      and column_name = 'application_path'
  ) then
    alter table public.applications rename column path to application_path;
  end if;
end $$;

alter table public.applications add column if not exists application_path text;
alter table public.applications add column if not exists full_name text;
alter table public.applications add column if not exists email text;
alter table public.applications add column if not exists location text;
alter table public.applications add column if not exists links jsonb default '[]'::jsonb;
alter table public.applications add column if not exists venture_description text;
alter table public.applications add column if not exists entry_state text;
alter table public.applications add column if not exists venture_context text;
alter table public.applications add column if not exists evidence_constraints_questions text;
alter table public.applications add column if not exists builder_capability text;
alter table public.applications add column if not exists builder_experience text;
alter table public.applications add column if not exists builder_availability text;
alter table public.applications add column if not exists builder_portfolio_links text;
alter table public.applications add column if not exists community_name text;
alter table public.applications add column if not exists community_contribution text;
alter table public.applications add column if not exists community_description text;
alter table public.applications add column if not exists attachment_path text;
alter table public.applications add column if not exists attachment_original_name text;
alter table public.applications add column if not exists attachment_mime_type text;
alter table public.applications add column if not exists attachment_size bigint;
alter table public.applications add column if not exists consent_to_contact boolean default false;
alter table public.applications add column if not exists consent_version text;
alter table public.applications add column if not exists consented_at timestamptz;
alter table public.applications add column if not exists idempotency_key text;
alter table public.applications add column if not exists notification_status text default 'pending';
alter table public.applications add column if not exists notification_attempts integer default 0;
alter table public.applications add column if not exists notification_last_error text;
alter table public.applications add column if not exists notification_sent_at timestamptz;
alter table public.applications add column if not exists submission_status text default 'received';

alter table public.applications alter column application_path set default null;
update public.applications set application_path = 'founder' where application_path is null and exists (select 1 from information_schema.columns where table_schema='public' and table_name='applications' and column_name='venture_description');

alter table public.applications drop constraint if exists applications_application_path_check;
alter table public.applications add constraint applications_application_path_check
  check (application_path in ('founder', 'builder', 'community'));

alter table public.applications drop constraint if exists applications_notification_status_check;
alter table public.applications add constraint applications_notification_status_check
  check (notification_status in ('pending', 'sent', 'failed'));

alter table public.applications drop constraint if exists applications_submission_status_check;
alter table public.applications add constraint applications_submission_status_check
  check (submission_status in ('received', 'processing', 'failed', 'attachment_failed', 'rejected'));

alter table public.applications drop constraint if exists applications_attachment_size_check;
alter table public.applications add constraint applications_attachment_size_check
  check (attachment_size is null or (attachment_size > 0 and attachment_size <= 10485760));

alter table public.applications drop constraint if exists applications_attachment_mime_check;
alter table public.applications add constraint applications_attachment_mime_check
  check (
    attachment_mime_type is null or attachment_mime_type in (
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    )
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

alter table public.applications enable row level security;
revoke all on table public.applications from anon, authenticated;
revoke execute on function public.set_applications_updated_at() from public, anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'application-attachments',
  'application-attachments',
  false,
  10485760,
  array['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- No public row-level policies or storage policies are created.
-- The service role remains the trusted server-side write path.
