# Fly.io Migration Runbook (`ighodalo-labs` Org)

This runbook deploys the Next.js application, Fly Postgres, and Tigris Object Storage inside the dedicated `ighodalo-labs` Fly.io organization.

## Prerequisites

1. Accept the Fly.io organization invitation sent to `basseyobeys@gmail.com` for the `ighodalo-labs` org (and verify billing is enabled on `ighodalo-labs`).
2. Install `flyctl` on Windows (PowerShell):
   ```powershell
   pwsh -Command "iwr https://fly.io/install.ps1 -useb | iex"
   ```
3. Authenticate:
   ```powershell
   fly auth login
   fly orgs list
   ```

## Step 1: Create the App in `ighodalo-labs` Org

```powershell
fly apps create ighodalo-labs-website --org ighodalo-labs
```

## Step 2: Provision Fly Postgres and Attach It

```powershell
fly postgres create --name ighodalo-labs-db --org ighodalo-labs --region lhr
fly postgres attach ighodalo-labs-db --app ighodalo-labs-website
```

`fly postgres attach` automatically sets the `DATABASE_URL` secret on `ighodalo-labs-website`.

## Step 3: Run the Database Migration

```powershell
Get-Content fly\migrations\001_fly_postgres_init.sql | fly postgres connect -a ighodalo-labs-db -d ighodalo_labs_website
```

Verify tables and views:
```powershell
fly postgres connect -a ighodalo-labs-db -d ighodalo_labs_website
# Inside psql:
# \dt public.*
# \dv public.*
```

## Step 4: Provision Tigris Object Storage (Private Attachments)

```powershell
fly storage create --org ighodalo-labs --name ighodalo-labs-attachments --app ighodalo-labs-website
```

Buckets are private by default; only `--public` makes them public. Do not pass `--private`, because current flyctl does not support it.

This automatically sets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, and `BUCKET_NAME` on the app. `lib/integrations.mjs` detects these automatically and uploads private applicant attachments directly to Tigris via AWS SigV4.

## Step 5: Set Application Secrets

```powershell
fly secrets set --app ighodalo-labs-website `
  EMAIL_PROVIDER_API_KEY="re_..." `
  EMAIL_FROM="Ighodalo Labs <hello@ighodalolabs.com>" `
  TURNSTILE_SECRET_KEY="..." `
  NEXT_PUBLIC_TURNSTILE_SITE_KEY="..." `
  UPSTASH_REDIS_REST_URL="https://..." `
  UPSTASH_REDIS_REST_TOKEN="..." `
  NEXT_PUBLIC_BUILDERS_TELEGRAM_URL="https://t.me/..."
```

## Step 6: Deploy

```powershell
fly deploy --app ighodalo-labs-website `
  --build-arg NEXT_PUBLIC_SITE_URL="https://ighodalolabs.com" `
  --build-arg NEXT_PUBLIC_INTAKE_MODE="prelaunch" `
  --build-arg NEXT_PUBLIC_TURNSTILE_SITE_KEY="<your-site-key>" `
  --build-arg NEXT_PUBLIC_BUILDERS_TELEGRAM_URL="<your-telegram-channel-url>"
```

## Step 7: Verify Live Endpoints

```powershell
curl https://ighodalo-labs-website.fly.dev/api/health
curl -I https://ighodalo-labs-website.fly.dev/pods
curl -I https://ighodalo-labs-website.fly.dev/events
```

Expected `/api/health` response:
```json
{
  "ok": true,
  "service": "ighodalo-labs-website",
  "database": "fly-postgres"
}
```

## Step 8: Cut Over Custom Domain on Cloudflare

1. Provision Fly TLS certificates:
   ```powershell
   fly certs add ighodalolabs.com --app ighodalo-labs-website
   fly certs add www.ighodalolabs.com --app ighodalo-labs-website
   fly certs show ighodalolabs.com --app ighodalo-labs-website
   ```
2. Update Cloudflare DNS records (`A` / `AAAA` or `CNAME` to `ighodalo-labs-website.fly.dev` as shown by `fly certs show`).
3. Keep Cloudflare SSL mode on **Full (strict)**.
4. Test all three intake forms (`/apply/start?path=founder`, `/apply/start?path=builder&sprints=1`, `/pods`) and confirm rows appear in `public.applications` and notification emails arrive at `hello@ighodalolabs.com`.
