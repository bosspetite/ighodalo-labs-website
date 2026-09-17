# Ighodalo Labs launch runbook

Status: MILESTONE 2 CODE COMPLETE. PRODUCTION CONFIGURATION AND VERIFICATION REQUIRED.

Deployment, DNS changes, production schema changes and production submissions require explicit approval.

## 1. Verify the live Supabase schema (do this first, change nothing)

1. Supabase Dashboard > SQL Editor > paste `supabase/VERIFY_SCHEMA.sql` > Run. It is read only.
2. Run the commented "data readiness" query at the bottom of that file separately. It returns counts only.
3. Save both outputs and have the developer review them. Confirm:
   - `applications` exists, RLS is enabled, and every browser role privilege shows `OK`.
   - Every base column shows `OK`. Any `MISSING` base column must be resolved before migrating.
   - No row has an attachment type outside the allowed list, and no row has a null `application_path`.
   - No public policies exist on `applications` or on storage objects for the attachment bucket.
   - `application-attachments` is private.
4. Take a database backup (Dashboard > Database > Backups) before step 2.

## 2. Apply the Milestone 2 migration (after review and approval)

1. Apply it to a **Preview** project first: run `supabase/IGHODALO_LABS_SUPABASE_SETUP.sql` on an empty Preview project, then run migration `202609170004` again to prove it is re-runnable.
2. On production, run `supabase/migrations/202609170004_milestone2_intake_operations.sql` once. It is additive and wrapped in a transaction.
3. Re-run `VERIFY_SCHEMA.sql`. Every Milestone 2 row must show `OK`. Nothing may show `NOT YET APPLIED`.
4. In Table Editor, change one test row's `review_status` and confirm that a row appears in `application_status_events` and that `status_changed_at` is set.
5. Leave the legacy `applications-private` bucket in place unless it is confirmed empty and unused.

Do not run `IGHODALO_LABS_SUPABASE_SETUP.sql` against an existing project.

## 3. Vercel environment (Production and Preview separately)

Required: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_APPLICATIONS_BUCKET`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM`, `CONSENT_VERSION=2026-09`.

Recommended: `APPLICATION_NOTIFICATION_EMAIL=hello@ighodalolabs.com`, `EMAIL_REPLY_TO=hello@ighodalolabs.com`, `CONTACT_EMAIL=hello@ighodalolabs.com`, `INTAKE_REVIEW_URL=https://supabase.com/dashboard/project/<ref>/editor`.

Optional: `CONTACT_NOTIFICATION_EMAIL`, `ALLOWED_ORIGINS`.

Must NOT be set in production: `EMAIL_API_URL`, `TURNSTILE_VERIFY_URL` (testing overrides only).

- Enable "Automatically expose System Environment Variables" so `VERCEL_URL` and `VERCEL_BRANCH_URL` reach the origin check.
- `NEXT_PUBLIC_` values are built into the site, so redeploy after changing them.
- Confirm no service-role key, Turnstile secret, email key or Redis token appears in the browser bundle.

## 4. Email (Resend)

- Verify the sending domain (SPF, DKIM, and ideally DMARC) for `ighodalolabs.com`.
- Set `EMAIL_FROM`, for example `Ighodalo Labs <hello@ighodalolabs.com>`.
- Confirm the hello@ighodalolabs.com mailbox receives mail and that replies to acknowledgements arrive there.

## 5. Abuse prevention

- Create a Turnstile widget for the production hostname and approved preview hostnames.
- Create an Upstash Redis database and set its REST URL and token. Limits are 20 application attempts and 10 contact attempts per IP per 15 minutes.

## 6. Domain and transport

- Confirm the canonical host and a single permanent redirect.
- Confirm HTTPS, HSTS, canonical tags, Open Graph URLs, the sitemap and robots on production.

## 7. Legal and privacy

- Obtain legal review of Privacy and Terms. Approve the retention period, deletion process, processor list and public privacy contact.
- Confirm the registered company wording.

## 8. Production smoke tests (use clearly marked test data, then archive the rows)

- Submit one Founder application with a PDF, one Builder application with a JPG, one Community application, and one Contact enquiry.
- For each, confirm:
  - The on screen reference matches the row's `reference`.
  - The internal email arrives at hello@ with the reference and review link.
  - The acknowledgement arrives with the reference, pathway next steps and hello@ reply-to.
  - The row appears in `intake_inbox`.
- Open an attachment from Storage. Confirm it has no public URL.
- Submit with consent unchecked and confirm it is blocked and nothing is stored.
- Double click submit and confirm one row.
- Temporarily use an invalid email API key on Preview and confirm the row is stored and listed in `intake_attention`.
- Confirm that a request without Turnstile is refused.
- Check mobile navigation, keyboard flow, 200 percent zoom, reduced motion, the console, metadata, the social preview and security headers.
- Run `npm test`, `npm run typecheck` and `npm run build` immediately before promotion.
- Set the test rows to `archived`.
