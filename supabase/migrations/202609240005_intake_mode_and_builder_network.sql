-- Migration: 202609240005_intake_mode_and_builder_network
-- Aligned with ighodalolabs.com Update Brief (24 September 2026) and Messaging Standard v2.1.
-- Adds intake_mode constrained text ('prelaunch' | 'open') to public.applications.

alter table public.applications add column if not exists intake_mode text;

alter table public.applications drop constraint if exists applications_intake_mode_check;
alter table public.applications add constraint applications_intake_mode_check
  check (intake_mode is null or intake_mode in ('prelaunch', 'open'));

comment on column public.applications.intake_mode is 'The intake mode in effect at submission (prelaunch or open; null for builder rows).';
