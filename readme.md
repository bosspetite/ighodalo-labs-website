# Ighodalo Labs website

Public website for Ighodalo Labs, an AI-native, builders-first Venture Studio. Next.js 16 (App Router, JSX), deployed on Vercel.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit and route tests (node --test)
npm run typecheck  # next typegen
npm run build
```

Without a `.env.local`, pages render but submissions return "temporarily unavailable" because Supabase and email are not configured. Copy `.env.example` to `.env.local` and point it at a **Preview** Supabase project to test intake locally. Under `next dev` only, Turnstile and rate limiting may be left unconfigured. Any production runtime (`next start`, Vercel) refuses submissions without them.

## Intake (Milestone 2)

| Route | Purpose |
|---|---|
| `/apply` | Choose Founder, Builder or Community / Partner |
| `/apply/start?path=...` | Application form (`POST /api/applications`) |
| `/contact` | Enquiry form (`POST /api/contact`) plus direct email |

Both endpoints share one pipeline:

1. Origin check, idempotency key, honeypot, rate limit
2. Validation with the same rules as the browser
3. Turnstile check
4. Persist to Supabase `public.applications`, which assigns the reference
5. Upload any attachment to the private bucket
6. Email the Labs team
7. Email the applicant an acknowledgement

Email failures are recorded on the row and never undo a stored submission.

Key files:
- `lib/intake-schema.mjs`: shared options, validation and next steps (browser and server)
- `lib/intake-request.mjs`: request guards and response handling for both routes
- `lib/submission-flow.mjs`: persist, attach, notify, acknowledge
- `lib/integrations.mjs`: Supabase REST, Storage, Resend, Turnstile, Upstash
- `lib/email-templates.mjs`: internal notification and acknowledgement copy
- `app/components/useIntakeSubmission.js`: shared browser submission behaviour

## Operations and launch

- `docs/INTAKE-OPERATIONS.md`: how the team sees and reviews submissions in Supabase
- `LAUNCH-RUNBOOK.md`: production configuration and verification steps
- `IMPLEMENTATION.md`: current status, decisions and known gaps
- `supabase/`: migrations, the canonical fresh install script, and `VERIFY_SCHEMA.sql`

## Copy rules

See `CLAUDE.md`. No dashes in copy. Ventures are described anonymously unless a venture has approved being named.
