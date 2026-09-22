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
- Lifecycle copy follows the Institutional Definition & Messaging Standard: explanatory copy uses Explore, Build, Ship, Scale, Ship means graduation from intensive Studio support, and every active venture is reviewed at least every three months. No venture review software was built.
- Founder value: the home page and How it works state the founder-led model (the founder brings the venture, Labs builds the execution around them) and list what founders gain, in `app/components/FounderSupport.jsx`. Every capability listed must stay traceable to the Standard.
- The internal image licence ledger moved from `public/images/README.md` (publicly served) to `docs/IMAGE-LICENSES.md`.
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
- No analytics are implemented.
- Unused design exploration components (`EvidenceShowcase`, `VenturePod`, `VenturePodImmersive`, `WhatHappensNext`, `BuildSequence`, `BuildersFirst`, `CapabilitiesInMotion`) remain in `app/components` and are not rendered.
- `lib/supabase/server.ts` and the `@supabase/supabase-js` dependency are currently unused.

## Repository cleanup flagged for later

**CONFIDENTIAL:** `Documents/MyPropGuard Creative Brief.html` and `Documents/MyPropGuard Working Document.html` name a venture and contain internal material. They are excluded from deployment by `.vercelignore` and are not served, but they are still in the repository. Remove them from the repository, and from its history if the repository is or becomes shared, once the owner approves.
