# Ighodalo Labs Website

Production website for Ighodalo Labs, an AI-native, builders-first venture studio and company-building infrastructure (`ighodalolabs.com`). Built with Next.js 16 (App Router, JSX) and deployed on Vercel.

Aligned with the **Institutional Definition & Messaging Standard (v2.1, 24 September 2026)** and **Website Brief V4**.

> This file replaces the two readmes that used to be tracked here (`README.md` and `readme.md`). Only one of them could exist on a Windows or macOS checkout, which is why a fresh clone showed `README.md` as already modified.

If you only need to change some words, add a page or deploy, read **`docs/EDITING-GUIDE.md`** instead. It is written for someone who is not a developer.

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit and route tests (node --test)
npm run typecheck  # next typegen
npm run build      # production build check
npm audit          # must report 0 critical and 0 high before any release
```

Without a `.env.local`, pages render but submissions return "temporarily unavailable" because Supabase and email are not configured. Copy `.env.example` to `.env.local` and point it at a **Preview** Supabase project to test intake locally. Under `next dev` only, Turnstile and rate limiting may be left unconfigured. Any production runtime (`next start`, Vercel) refuses submissions without them.

---

## Pages

| Route | What it is |
|---|---|
| `/` | Home |
| `/how-it-works` | Entry states and the four stages |
| `/about` | Mission, builders-first philosophy, operating principles |
| `/ventures` | The nine ventures currently in Build |
| `/team` | Core team and the Builders Network |
| `/builders` | Builders Network: roles, matching, how builder equity works |
| `/events` | Events, starting with The Founders Buffet |
| `/insights` | Insights index, with `/insights/[slug]` for each post |
| `/faq` | Ten questions, with FAQPage structured data |
| `/apply` | Choose Founder, Builder or Partner |
| `/apply/start?path=...` | Application form (`POST /api/applications`) |
| `/contact` | Enquiry form (`POST /api/contact`) plus direct email |
| `/privacy`, `/terms` | Legal |
| `/llms.txt` | Plain text summary for AI crawlers |

Content for Ventures, Team, Builders, Events, Insights and FAQ lives in one file: `lib/studio-content.mjs`. Edit it there and every page, the sitemap and `/llms.txt` follow.

**When you add a page**, do all four of these or it will not be found:

1. Create `app/<route>/page.jsx` and export `metadata` from `pageMetadata()` in `lib/site.mjs`.
2. Add the route to `app/sitemap.js` with the date its content last changed.
3. Add a link to it in `app/components/Footer.jsx`.
4. Build the page from `PageSection` and `ClosingCTA` so it keeps the site's section rhythm.

---

## Canonical domain and SEO

- **Production canonical URL:** `https://ighodalolabs.com`
- Canonical tags, Open Graph URLs and images, JSON-LD Organization schema, `sitemap.xml` and `robots.txt` all strictly point to `https://ighodalolabs.com`.
- **Host redirects (308):** `www.ighodalolabs.com` and `ighodalo-labs.vercel.app` redirect with status 308 to `https://ighodalolabs.com`. Preview deployments remain `noindex`.
- `lib/site.mjs` refuses any `NEXT_PUBLIC_SITE_URL` that points at a `*.vercel.app` or `*.netlify.app` host, so a preview domain can never end up in a canonical tag.

---

## Design system

Colour is restricted to five grounds. Anything outside this list is a bug.

| Token | Value | Use |
|---|---|---|
| Forest | `#183A37` | Primary dark ground |
| Deep green | `#102C2B` | Second dark ground |
| Evidence | `#102D2A` | Footer and evidence bands |
| Milk | `#F5F4F1` | Primary light ground |
| Warm grey | `#EDEBE6` | Second light ground |

Pages alternate **forest, milk, warm grey, forest** and resolve on a dark ground. `PageSection` takes a `ground` prop and sets the matching text, rule and card tokens, so new sections cannot drift.

Rules come from four values, never ad hoc: `rgba(24,58,55,.08)` hair, `.14` card edge, `.16` between groups, `.28` section head. On dark grounds the same four use `rgba(245,244,241,…)`. Interactive borders use `--control-line` (`#7B8E8B`), which holds 3:1 against both light grounds.

Gold `#B8933F` stays full strength as a fill, rule, dot and button. **Gold as text goes through `--gold-text`**, which is `#7A5F1E` on light grounds and `#C9A54E` on dark ones. Plain `#B8933F` text fails WCAG AA on every ground the site uses, so never set `color: #B8933F` directly.

---

## Pre-launch intake mode (`INTAKE_MODE`)

The official studio launch is **January 2027**, and venture intake is frozen until then. The freeze covers founders only: builders may join the Builders Network and institutions may enquire about partnering in either mode.

The server configuration setting `INTAKE_MODE` (or `NEXT_PUBLIC_INTAKE_MODE`) controls the founder path without code changes:

| Element | `prelaunch` (default until launch) | `open` (from launch) |
|---|---|---|
| Hero status line | Venture intake opens January 2027 | Open for applications |
| Header button | Register interest | Apply |
| Founder CTA | Register as a founder | Apply as a founder |
| Founder form submit button | Register interest | Submit application |
| Founder card status label | Opens January 2027 | Open for applications |
| Founder success message | Interest registered, intake opens January 2027 | Rolling review confirmation |
| Database record | `intake_mode: 'prelaunch'` | `intake_mode: 'open'` |

Builders Network CTAs always read **"Join the Builders Network"**. Institutional partner CTAs always read **"Partner with us"**.

### Launch day switch

- **Switch owner:** Website Lead
- **Launch date:** January 2027
- **Action:** Set `INTAKE_MODE=open` and `NEXT_PUBLIC_INTAKE_MODE=open` in the Vercel production environment variables, then trigger a production redeployment. Confirm the final terms have been signed off before switching.

---

## Participation pathways

1. **Founders (`/apply/start?path=founder`):** Register interest (pre-launch) or apply (open). Captures one of 7 canonical entry states, venture description, operating context and constraints.
2. **Builders Network (`/apply/start?path=builder`):** Hands-on builders register capability, experience and availability, with builder equity pool framing.
3. **Partner with us (`/contact?topic=partner`):** Institutional partners. The legacy route `/apply/start?path=community` redirects (301) to `/contact?topic=partner`.

---

## Intake pipeline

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

---

## Intentional deviations (confirmed by the Labs)

1. **Attachment uploads:** the form accepts image formats (`image/png`, `image/jpeg`, `image/webp`) alongside document formats (`application/pdf`, `application/msword`, `.docx`), with a 10 MB limit and strict magic-byte verification.
2. **Contact form for partner enquiries:** the protected `/contact` form doubles as the institutional partner enquiry surface (`/contact?topic=partner`), pre-selecting "Partnering with Ighodalo Labs".

---

## Copy and governance rules

- **Institutional definition:** "An AI-native, builders-first venture studio."
- **Studio work model:** founders and venture leads lead their own companies throughout. The studio builds capability around them.
- **Forbidden phrases:** never use "founder-led", "Builder Pool" (use "Builders Network") or "Equity Partner" on the public site. "Partner with us" is reserved for institutions. Do not use the phrase "we do not replace them" anywhere on the site.
- **Process:** strictly Prospect, Explore, Build, Scale. SHIP, KILL and ITERATE are 90-day review decisions, never stages. "Build. Ship. Scale." may appear only as a short brand tagline, never as the process.
- **Builder equity guardrails:** always use "can earn" and "meaningful contribution". Never promise equity or publish percentages for an individual builder. Always state "not employment" nearby.
- **Legal pages:** never name outside counsel, and never say that any wording is pending, under review or will be updated.
- **House style:** short sentences. No em dashes, en dashes or spaced hyphens. See `CLAUDE.md`.

---

## Operations and launch

- `docs/EDITING-GUIDE.md`: change text, add a page, deploy. Written for non-developers.
- `docs/INTAKE-OPERATIONS.md`: how the team sees and reviews submissions in Supabase
- `LAUNCH-RUNBOOK.md`: production configuration and verification steps
- `IMPLEMENTATION.md`: current status, decisions and known gaps
- `supabase/`: migrations, the canonical fresh install script, and `VERIFY_SCHEMA.sql`

---

## Questions and sign-off

All website questions, legal reviews and sign-offs go to **[hello@ighodalolabs.com](mailto:hello@ighodalolabs.com)**.
