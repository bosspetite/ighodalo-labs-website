# Ighodalo Labs launch runbook

Status: CONFIGURATION REQUIRED BEFORE PRODUCTION LAUNCH

## Vercel and environments

- Create or confirm the paid Vercel project and authorised owners.
- Configure every `.env.example` variable independently for Preview and Production.
- Use preview-only Supabase, Turnstile, email, and rate-limit resources where real applicant data must not be created.
- Confirm no service-role, Turnstile secret, email key, or Redis token is exposed to the browser bundle.

## Supabase

- Create the production project.
- Apply the SQL migrations in filename order from `supabase/migrations/`.
- Verify RLS is enabled on `applications`.
- Verify `anon` and `authenticated` cannot select, insert, update, or delete application rows.
- Confirm `application-attachments` is private and limited to the approved document types and 10 MB.
- Confirm an uploaded object cannot be fetched through a public URL.
- Confirm only a server-created short-lived signed URL can support a future authorised operator workflow.

## Abuse prevention and notifications

- Create Turnstile sites for production and approved preview hosts.
- Configure site keys and server secrets.
- Configure Upstash Redis REST credentials and verify limits across multiple function instances.
- Verify the transactional email sender domain.
- Provision and confirm the application notification mailbox.
- Provision and confirm the public contact mailbox, then set `CONTACT_EMAIL`.
- Test pending, sent, failed, and provider-recovery notification states with non-customer test data.

## Domain and transport

- Confirm ownership of the canonical domain.
- Configure DNS after explicit deployment approval.
- Decide the canonical apex or `www` host and configure a single permanent redirect.
- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.
- Confirm HTTPS, HSTS, canonical tags, Open Graph URLs, sitemap URLs, and robots behavior on production.

## Legal and privacy

- Obtain final legal review of Privacy and Terms.
- Approve the retention period, deletion process, applicant rights language, processor list, and public privacy contact.
- Keep legal review as a launch gate even though internal draft labels are not displayed publicly.
- Confirm registered-company wording before public launch.

## Analytics

- Select and configure a privacy-conscious provider, or intentionally launch without analytics.
- Permit only aggregate page and application progress events.
- Verify no name, email, location, answer, file detail, or applicant URL value is transmitted.

## Production smoke tests

- Direct-load every public route, the 404 page, and the error boundary.
- Test Founder, Builder, and Community applications.
- Test validation, consent, Turnstile, rate limiting, file rejection, upload failure, database failure, notification retry, and success.
- Verify duplicate retries create one row.
- Verify service-role credentials never appear in HTML, JavaScript, responses, logs, or source maps.
- Check mobile navigation, keyboard flow, 200 percent zoom, reduced motion, console, metadata, social preview, sitemap, robots, and security headers.
- Run `npm test`, `npm run typecheck`, and `npm run build` immediately before promotion.

Deployment, DNS changes, and production submissions require explicit approval.
