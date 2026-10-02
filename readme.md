# Ighodalo Labs Website

Production website for Ighodalo Labs, an AI-native, builders-first Venture Studio and company-building infrastructure (`ighodalolabs.com`). Built with Next.js 16 (App Router, JSX) and deployed on Vercel.

Aligned with the **Institutional Definition & Messaging Standard (v2.1, 24 September 2026)** and **Website Brief V4**.

---

## Run Locally

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit and integration tests (node --test)
npm run build      # production build check
```

Without a `.env.local`, pages render but submissions return "temporarily unavailable" because Supabase and email are not configured. Copy `.env.example` to `.env.local` and point it at a preview Supabase project to test intake locally. Under `next dev` only, Turnstile and rate limiting may be left unconfigured. Any production runtime (`next start`, Vercel) refuses submissions without them.

---

## Canonical Domain & SEO (P1)

- **Production canonical URL:** `https://ighodalolabs.com`
- Canonical tags, Open Graph URLs/images, JSON-LD Organization schema, `sitemap.xml` and `robots.txt` all strictly point to `https://ighodalolabs.com`.
- **Host redirects (308):** `www.ighodalolabs.com` and `ighodalo-labs.vercel.app` redirect with status 308 to `https://ighodalolabs.com`. Preview deployments remain `noindex`.

---

## Pre-Launch Intake Mode (`INTAKE_MODE`)

The official Studio launch is **January 2027**, and venture intake is frozen until then. The freeze covers founders only: builders may join the Builders Network and institutions may enquire about partnering in either mode.

The server configuration setting `INTAKE_MODE` (or `NEXT_PUBLIC_INTAKE_MODE`) controls the founder path without code changes:

| Element | `prelaunch` (Default until launch) | `open` (From launch) |
|---|---|---|
| Hero eyebrow | Venture intake opens January 2027 | Open for applications |
| Header button | Register interest | Apply |
| Founder CTA | Register as a founder | Apply as a founder |
| Founder form submit button | Register interest | Submit application |
| Founder card status label | Opens January 2027 | Open for applications |
| Founder success message | Thank you. Your interest is registered. Venture intake opens at our launch in January 2027. We will be in touch when it opens. | Application received. We review on a rolling basis and will be in touch. |
| Founder acknowledgement email | Same wording as success message, with submission reference | Rolling review confirmation |
| Database record | `intake_mode: 'prelaunch'` | `intake_mode: 'open'` |

Builders Network CTAs always read **"Join the Builders Network"**. Institutional partner CTAs always read **"Partner with us"**.

### Launch Day Switch
- **Switch Owner:** Website Lead / DevOps Engineer
- **Launch Date:** January 2027
- **Action:** Set `INTAKE_MODE=open` and `NEXT_PUBLIC_INTAKE_MODE=open` in the Vercel Production Environment Variables, then trigger a production redeployment. Ensure legal counsel (CrestHall Attorneys) has signed off on final terms prior to switching.

---

## Participation Pathways

The retired "Community / Partner" pathway has been replaced with two distinct pathways alongside founders:

1. **Founders (`/apply/start?path=founder`):** Register interest (pre-launch) or apply (open). Captures one of 7 canonical Entry States, venture description, operating context, and constraints.
2. **Builders Network (`/apply/start?path=builder`):** Hands-on builders register capability, experience, and availability. Features builder equity pool framing ("Value creators share in the value they help create").
3. **Partner with us (`/contact?topic=partner`):** Institutional partners (annual studio sponsorship). The legacy route `/apply/start?path=community` redirects (301) directly to `/contact?topic=partner`.

---

## Intentional Deviations (Confirmed by the Labs)

As confirmed in the 24 September 2026 brief, two intentional deviations from the original Phase 1 specification are preserved:

1. **Attachment Uploads:** Form accepts image formats (`image/png`, `image/jpeg`, `image/webp`) in addition to document formats (`application/pdf`, `application/msword`, `.docx`), with a 10 MB file size limit and strict magic-byte verification.
2. **Contact Form for Partner Enquiries:** A complete, protected `/contact` form with Turnstile, honeypot, and rate limiting doubles as the institutional partner enquiry surface (`/contact?topic=partner`), with automatic pre-selection of "Partnering with Ighodalo Labs".

---

## Copy & Institutional Governance Rules

- **Institutional Definition:** "An AI-native, builders-first venture studio."
- **Studio Work Model:** We work with founders and venture leads; we do not replace them.
- **Forbidden Phrases:** Never use "founder-led", "Builder Pool" (use "Builders Network"), or "Equity Partner" on the public site. "Partner with us" is reserved exclusively for institutions.
- **Process:** Strictly `Prospect → Explore → Build → Scale`. SHIP, KILL, and ITERATE are 90-day review decisions, never stages. "Build. Ship. Scale." may appear only as a short brand tagline, never as the process.
- **Builder Equity Guardrails:** Always use "can earn" and "meaningful contribution". Never promise equity or publish percentages/numbers. Always state "not employment" nearby.
- **House Style:** Short sentences; no em dashes (`—`), en dashes (`–`), or spaced hyphens (` - `).

---

## Questions & Sign-Off

All website questions, legal reviews, and sign-offs go to: **[hello@ighodalolabs.com](mailto:hello@ighodalolabs.com)**.
