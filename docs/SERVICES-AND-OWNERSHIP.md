# Services, ownership and costs

Prepared for the handover to Ighodalo Labs. Covers Pre-launch Checklist #40 and Code Review #22.

This file lists every outside service the website depends on, what breaks without it,
and every setting name held in Vercel. It does not contain any secret values, and it
must never contain them.

Bassey fills the Owner and Cost columns. Desmond checks the list against what he knows,
then uses it as the tick list for the migration in rows 41 to 45.

## 1. The services

| # | Service | What it does here | What breaks without it | Account owner today | Cost | Moved? |
|---|---------|-------------------|------------------------|---------------------|------|--------|
| 1 | GitHub | Holds the code. Repository is private. | No source of truth, and Vercel has nothing to deploy. | Bassey (personal) | | |
| 2 | Vercel | Builds and hosts the live site. | The website goes offline. | Bassey (personal) | | |
| 3 | Supabase, database | Stores every form submission in table public.applications. | Every form fails. Leads are lost. | | | |
| 4 | Supabase, storage | Holds founder attachments in the private bucket application-attachments. | Uploads fail. Existing attachments unreachable. | | | |
| 5 | Resend | Sends the confirmation email to the person and the notification to hello@. | Submissions still save, but nobody is told. | | | |
| 6 | Cloudflare, DNS | Runs DNS for ighodalolabs.com. | Website and email both stop resolving. | | | |
| 7 | Cloudflare Turnstile | Blocks bots on all four forms. | Forms fail closed, by design. Nothing can be submitted. | | | |
| 8 | Upstash Redis | Rate limits submissions. | Forms fail closed, by design. | | | |
| 9 | Zoho Mail | Hosts the hello@ighodalolabs.com mailbox. MX points to Zoho. | The address on every page stops receiving. | | | |
| 10 | Domain registrar | Holds the registration for ighodalolabs.com. TO CONFIRM: Bassey to name the registrar. | Whoever holds this controls the site and the email. | | | |
| 11 | Google Search Console | Search visibility and indexing. | No visibility into search problems. | | | |
| 12 | Bing Webmaster Tools | Same, for Bing. | As above. | | | |
| 13 | Vercel Analytics | Cookieless visitor analytics and form funnel events (starts and submissions). | Analytics stops recording; site is unaffected. | Part of Vercel project | Included | |

Analytics note: Vercel Analytics is active (Checklist #29) directly within the Vercel project, so transferring the Vercel project transfers the analytics data automatically.

## 2. Settings held in Vercel

These are the NAMES only. The values live in Vercel and are not written down here.
During the migration each one must be recreated in the company account, and every
secret must be replaced with a new value, not copied across (Checklist #44).

### Site and mode
- NEXT_PUBLIC_SITE_URL
- NEXT_PUBLIC_INTAKE_MODE
- INTAKE_MODE
- CONTACT_EMAIL
- CONSENT_VERSION
- ALLOWED_ORIGINS (optional)

### Supabase
- NEXT_PUBLIC_SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY (secret, rotate on move)
- SUPABASE_APPLICATIONS_BUCKET

### Cloudflare Turnstile
- NEXT_PUBLIC_TURNSTILE_SITE_KEY
- TURNSTILE_SECRET_KEY (secret, rotate on move)

### Email, Resend
- EMAIL_PROVIDER_API_KEY (secret, rotate on move)
- EMAIL_FROM
- APPLICATION_NOTIFICATION_EMAIL
- CONTACT_NOTIFICATION_EMAIL
- EMAIL_REPLY_TO
- INTAKE_REVIEW_URL (optional)
- EMAIL_API_URL (optional, testing only)

### Upstash Redis
- UPSTASH_REDIS_REST_URL
- UPSTASH_REDIS_REST_TOKEN (secret, rotate on move)

### Search verification
- NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
- NEXT_PUBLIC_BING_SITE_VERIFICATION

Five of these are secrets and must be rotated: the Supabase service role key, the
Turnstile secret, the Resend API key, the Upstash token, and the Upstash URL if the
instance itself is replaced.

## 3. Order to move things in

Order matters. Moving hosting before the code leaves the site deploying from an
account nobody controls.

1. Agree this list with Desmond (#40).
2. Transfer the GitHub repository to the company organisation (#41).
3. Move the Vercel project to a company team and reconnect it to the transferred
   repository (#42 and #56).
4. Move Supabase, Resend, Turnstile and Upstash to company accounts, then set every
   value again in Vercel and rotate all five secrets (#44).
5. Move the domain and DNS to a company login, turn auto renew on, and put a company
   payment method on it (#43).
6. Retest all four forms end to end after the keys change (#1 to #3). This is not
   optional: rotating keys is exactly when forms break quietly.
7. Remove Bassey's personal accounts, leaving him as a team member only (#45).

## 4. Checks that must pass after the move

- The site still loads at https://ighodalolabs.com.
- A push to the company repository triggers a deploy.
- All four forms submit, store a row, and send both emails.
- A founder attachment uploads and is reachable only through a signed link.
- hello@ighodalolabs.com still receives.
- Desmond can sign in as owner to every service in section 1.
