# Ighodalo Labs website implementation

## Current status: Milestone 2 (Application and Participation Experience) code complete

Implemented and tested locally. **Not yet verified against the production Supabase project or live email, Turnstile and Upstash accounts.** See LAUNCH-RUNBOOK.md.

### Intake
- One intake pipeline for Founder, Builder, Community / Partner applications and contact enquiries, stored in `public.applications`.
- Every record has a UUID and a human readable reference (`ILF`, `ILB`, `ILC` or `ILQ` plus a serial). It also stores the pathway, identity, organisation where relevant, timestamps, answers, attachment reference, consent version, a review lifecycle (`new`, `in_review`, `contacted`, `progressed`, `declined`, `archived`), owner, reviewed time, next step, internal notes, and notification and acknowledgement state.
- Status and owner changes are recorded in `application_status_events` by a database trigger.
- Operational views: `intake_inbox`, `intake_attention`, `intake_register`. The review surface is the Supabase Dashboard (docs/INTAKE-OPERATIONS.md). No custom admin application exists by design.
- The internal notification goes to hello@ighodalolabs.com by default. The applicant acknowledgement uses hello@ as reply-to.

### Correctness and security fixes in Milestone 2
- Removed the server fallback that invented emails, descriptions and consent for invalid submissions. Invalid input now returns 422 with field errors and is never stored. The server can never record consent that was not given.
- The browser and the server use the same validation module (`lib/intake-schema.mjs`).
- Attachments: PDF, DOC, DOCX, PNG, JPG and WEBP are accepted, verified by file signature and stored with a canonical MIME type. The bucket and database constraint accept images, which previously failed after the row was inserted.
- Idempotency keys are tied to submission content in the browser, and the server stores a content fingerprint. A corrected resubmission can never silently reuse a stale record.
- Production fails closed without Turnstile or Upstash, including when the provider is unreachable.
- The origin allowlist no longer accepts any `*.vercel.app` host. It allows the canonical domains, the Vercel deployment hosts from system variables, the serving host, and `ALLOWED_ORIGINS`. A missing Origin is refused in production.
- Removed the public `/api/supabase-test` endpoint.

### Copy and institutional consistency
- The public showcase anonymises both ventures. Image files were renamed to neutral names.
- Capital is no longer presented as a core Labs input. The OG line is "Founders. Builders. Infrastructure. Execution."
- Build, Ship, Scale is kept, with an added statement that evidence decides whether a venture continues, changes course or stops. No venture review software was built.
- The Builder copy explains the Builder Pool, states that applying is not employment, and says Pods are built around the venture.
- The header Apply button goes to the `/apply` chooser.
- The privacy page describes the implemented system.

## Authority conflicts resolved (earlier phases)

The older Website Brief and UI kit describe a startup factory, an Apply to Match to Build to Govern lifecycle, a developer-only Builder path, an Investor path, and fixed four-role Pods. The implementation follows the Institutional Definition instead: AI-native, builders-first Venture Studio, adaptive Venture Pods, flexible entry states, Build to Ship to Scale, and Founder, Builder and Community paths.

## Schema history and drift

`supabase/migrations/0001` to `0003` and the earlier consolidated script disagreed with each other. For example, 0001 created an unused `applications-private` bucket and a `payload` column, and 0003 allows a `failed` submission status. The live schema is therefore unknown. Milestone 2 migration `202609170004` is additive and re-runnable, and never drops anything. It must only be applied after `supabase/VERIFY_SCHEMA.sql` output has been reviewed.

## Known gaps and deliberate non-goals
- Legal review of Privacy and Terms, retention period, deletion process and processor list are still outstanding.
- No automatic email retry job. Failures surface in `intake_attention` for manual follow up.
- Privacy-friendly Vercel Analytics is implemented (cookieless, tracking aggregate pageviews, form starts and form submissions, aligned with Privacy Policy).
- Dead design exploration components (`EvidenceShowcase`, `VenturePod`, `VenturePodImmersive`, `WhatHappensNext`, `BuildSequence`, `BuildersFirst`, `CapabilitiesInMotion`) have been removed from `app/components`.
- Unused `lib/supabase/server.ts` and `@supabase/supabase-js` dependency have been removed. Supabase operations use lightweight native fetch against PostgREST and Storage APIs in `lib/integrations.mjs`.

## Repository cleanup

**Done.** Two internal venture documents used to sit in `Documents/`. They were removed from the working tree, and the Git history was rewritten with `git filter-repo` so they are not recoverable from any past commit. See `Documents/CONFIDENTIAL-CLEANUP-REQUIRED.md` for the record of what was run and what it means for anyone holding an older clone.

**Rule going forward:** internal or client working material does not belong in this repository, even excluded from deployment. `.vercelignore` stops a file being served; it does not stop it being read by anyone with repository access.
