# Ighodalo Labs

The production website for Ighodalo Labs—an AI-native, builders-first venture studio that builds and strengthens companies.

The experience follows the Ighodalo Labs design system: editorial typography, deep green and warm neutral surfaces, restrained gold accents, purposeful motion, and real-world company-building photography. Its core operating idea is simple: **Build. Ship. Scale.**

## Stack

- Next.js 16 App Router and React 19
- Custom CSS implementing the Ighodalo Labs design system
- Pinned Fontsource packages for Hanken Grotesk and Space Grotesk
- Supabase Postgres and private Storage through server-only REST calls
- Cloudflare Turnstile
- Upstash Redis rate limiting
- Resend-compatible transactional email
- Node test runner

## Local setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and add only the credentials available to you.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

Without external credentials, public pages work locally. The intake endpoint fails safely with a configuration-required response. Local development has an explicit Turnstile bypass and in-memory rate limiter. Production fails closed when either production control is missing.

## Repository structure

```text
app/                  Next.js pages, layouts, and API routes
lib/                  Server integrations, validation, and security helpers
public/               Production images, icons, and brand assets
supabase/migrations/  Ordered database migrations
tests/                Application intake and failure-path tests
IMPLEMENTATION.md     Product and engineering implementation notes
LAUNCH-RUNBOOK.md     Pre-launch and production verification checklist
```

Local design explorations, temporary exports, credentials, dependencies, and build output are intentionally excluded from the production repository.

## Public routes

- `/`
- `/how-it-works`
- `/apply`
- `/apply/start`, intentionally marked `noindex`
- `/about`
- `/contact`
- `/privacy`
- `/terms`

The app also includes branded not-found, route error, and global error states. `/api/applications` is server-only intake infrastructure and is excluded from search indexing.

## Application architecture

Founder, Builder, and Community share one controlled adaptive form. The browser sends multipart form data and a stable idempotency key to the server route. The server validates fields, honeypot, Turnstile, rate limit, attachment metadata, and file signature before private upload and persistence.

The browser never writes to Supabase. The service-role key remains server-only. A unique database constraint prevents duplicate application rows. Notification failures preserve the application, record a non-sensitive retry state, and return an honest stored-but-notified-later response.

## Supabase setup

1. Create the production Supabase project.
2. Apply the ordered files in `supabase/migrations/`, or use `supabase/IGHODALO_LABS_SUPABASE_SETUP.sql` for a fresh consolidated setup.
3. Confirm RLS is enabled and `anon` and `authenticated` have no table privileges.
4. Confirm the `application-attachments` bucket exists and is private.
5. Confirm no public Storage policy grants applicant-file access.
6. Set `SUPABASE_APPLICATIONS_BUCKET=application-attachments`.
7. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only and outside every `NEXT_PUBLIC_` variable.

## Turnstile, email, and rate limiting

Create a Turnstile site for the canonical production and approved preview hosts. Configure both the public site key and server secret.

Verify the transactional email sender domain, provision the application notification mailbox, then configure the provider API key, sender identity, and notification destination. Subjects contain no applicant PII.

Create an Upstash Redis database and configure its REST URL and token. The application endpoint permits only the canonical site origin and approved local origins.

## Security architecture

Security controls include server-authoritative validation, RLS, private attachments, service-role isolation, strict origin checking, Turnstile verification, honeypot detection, rate limiting, idempotency, safe notification retries, restricted logging, and centrally configured CSP, HSTS, content-type, referrer, frame, and permissions headers.

Structured logs contain only request ID, route, outcome, and non-sensitive failure code. Applicant PII, answers, files, provider objects, and secrets are never logged or sent to analytics.

## Testing

- `npm test`
- `npm run typecheck`
- `npm run build`

Tests cover all three path schemas, invalid input, consent, attachment rejection, honeypot, Turnstile rejection, idempotency, notification transitions, and retry behavior.

## Deployment

Do not deploy until every blocker in `LAUNCH-RUNBOOK.md` is complete. When authorised, create or link the paid Vercel project, configure environment variables separately for preview and production, verify the canonical domain, run the full build and smoke-test matrix, and only then promote the deployment.

## Known launch blockers

Turnstile, transactional email, Upstash rate limiting, the canonical domain and DNS, final legal review, retention policy, processor confirmation, analytics selection, and live end-to-end smoke tests remain external launch requirements until completed in `LAUNCH-RUNBOOK.md`.
