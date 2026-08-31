# Ighodalo Labs website implementation

## Phase 1 status

The production site shell, homepage, How it works narrative, application paths, adaptive form, server-side intake endpoint, persistence migration, private attachment architecture, consent versioning, abuse controls, idempotency, and notification retry states are implemented. It never presents an unconfigured submission as successful.

## Authority conflicts resolved

The older Website Brief and UI kit describe Ighodalo Labs as a startup factory, use a universal Apply to Match to Build to Govern lifecycle, focus the Builder path on developers, include an Investor application path, and describe Venture Pods as four fixed roles. Those ideas conflict with the Institutional Definition and Messaging Standard.

The production implementation therefore uses the canonical AI-native, builders-first Venture Studio identity, adaptive multidisciplinary Venture Pods, flexible Entry States, Build to Ship to Scale as the Labs model, and Founder, Builder, and Community application paths.

## Configuration still required

## Configuration required before production launch

Apply every Supabase migration in filename order and verify the private `application-attachments` bucket. Supply every value documented in `.env.example`, including Supabase service-role access, Cloudflare Turnstile, Resend-compatible transactional email, and Upstash Redis rate limiting. Provision and verify the application notification mailbox and sender identity.

Local development uses an explicit in-memory rate limiter and an explicit Turnstile bypass only when those credentials are absent. Production fails closed if either control is unconfigured.

Final legal review is required for Privacy and Terms. A final retention period and processor list are deliberately not invented.

Deployment is intentionally not configured or attempted in this pass.
