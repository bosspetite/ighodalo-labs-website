-- Phase 2 application intake hardening. Apply after 202608300001_create_applications.sql.

alter table public.applications rename column path to application_path;
alter table public.applications rename column notification_failure_code to notification_last_error;

alter table public.applications
  add column if not exists venture_description text,
  add column if not exists entry_state text,
  add column if not exists venture_context text,
  add column if not exists evidence_constraints_questions text,
  add column if not exists builder_capability text,
  add column if not exists builder_experience text,
  add column if not exists builder_availability text,
  add column if not exists builder_portfolio_links text,
  add column if not exists community_name text,
  add column if not exists community_contribution text,
  add column if not exists community_description text,
  add column if not exists attachment_original_name text,
  add column if not exists attachment_mime_type text,
  add column if not exists attachment_size bigint,
  add column if not exists notification_sent_at timestamptz,
  add column if not exists submission_status text not null default 'processing';

alter table public.applications drop constraint if exists applications_notification_status_check;
update public.applications set notification_status = 'failed' where notification_status = 'retry_pending';
alter table public.applications add constraint applications_notification_status_check
  check (notification_status in ('pending', 'sent', 'failed'));

alter table public.applications add constraint applications_submission_status_check
  check (submission_status in ('processing', 'received', 'attachment_failed', 'rejected'));
alter table public.applications add constraint applications_attachment_size_check
  check (attachment_size is null or (attachment_size > 0 and attachment_size <= 10485760));
alter table public.applications add constraint applications_attachment_mime_check
  check (attachment_mime_type is null or attachment_mime_type in (
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ));

update public.applications set submission_status = 'received' where submission_status = 'processing';

create or replace function public.set_applications_updated_at()
returns trigger language plpgsql security invoker set search_path = '' as $$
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
  array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document']
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- No anon/authenticated policies are created for applications or this bucket.
-- Server-only service-role requests perform persistence and private uploads.
