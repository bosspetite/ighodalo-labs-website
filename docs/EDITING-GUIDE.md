# Editing the Ighodalo Labs website

Written for someone who is not a developer. If you can edit a document and press a button, you can do everything in this guide.

Three things are covered: change some words, add a page, and deploy. There is also a short list of things to never change without a developer.

---

## Before you start, once

You need two accounts:

1. **GitHub**, where the website's text and code live.
2. **Vercel**, which takes whatever is in GitHub and puts it on ighodalolabs.com.

You do not need to install anything. Everything below happens in a web browser.

---

## 1. Change some words

Say you want to change a sentence on the About page.

**Step 1. Find the file.**

Open the repository on GitHub. Website pages live in the `app` folder, one folder per page:

| Page on the site | File to open |
|---|---|
| Home | `app/page.jsx` |
| How it works | `app/how-it-works/page.jsx` |
| About | `app/about/page.jsx` |
| Ventures | `lib/studio-content.mjs` |
| Team | `lib/studio-content.mjs` |
| Builders Network | `app/builders/page.jsx` |
| Events | `lib/studio-content.mjs` |
| Insights | `lib/studio-content.mjs` |
| FAQ | `lib/studio-content.mjs` |
| Contact | `app/contact/page.jsx` |
| Apply | `app/apply/page.jsx` |
| Privacy | `app/privacy/page.jsx` |
| Terms | `app/terms/page.jsx` |

The ventures, the team list, the FAQ questions, the event details and the insight posts are all in **one** file, `lib/studio-content.mjs`. That is the file to open for most content changes.

**Step 2. Use GitHub's search to find the exact sentence.**

Press `/` on the GitHub page, or use the search box, and paste a few words of the sentence you want to change. GitHub will show you which file it is in. Click the file.

**Step 3. Edit it.**

Click the pencil icon at the top right of the file. Change the words. Only touch the text between the quote marks or between the angle brackets, for example:

```
summary: 'Premium home cleaning, starting in Ibadan.'
```

You can change `Premium home cleaning, starting in Ibadan.` to anything you like. Do not remove the quote marks around it, and do not remove the comma at the end.

**Step 4. Save it.**

Scroll down. In the box, write a short line saying what you changed, for example `Update Cleanse.ng summary`. Choose **Commit directly to the main branch**. Click **Commit changes**.

**Step 5. Wait about a minute.**

Vercel sees the change and rebuilds the site automatically. Refresh ighodalolabs.com and your change is live.

### House rules for any text you write

- No dashes. No long dash, no short dash, and no hyphen used as a dash with spaces around it. Use a comma, a full stop, or rewrite the sentence. Hyphens inside a word, like `AI-native`, are fine.
- British spelling, so `organisation`, not `organization`.
- Never write that anything on the site is pending, under review or will be updated later.
- Never name our lawyers on the public site.
- Never promise a specific equity percentage to an individual builder. Use "can earn" and "meaningful contribution".

---

## 2. Add a page

This one needs four small changes, not one. If any is missed, the page exists but nobody can find it.

**Step 1. Create the page.**

In GitHub, click **Add file**, then **Create new file**. For a page at `ighodalolabs.com/press`, type this as the filename:

```
app/press/page.jsx
```

Paste this in, then change the words:

```jsx
import PageIntro from '../components/PageIntro';
import PageSection from '../components/PageSection';
import ClosingCTA from '../components/ClosingCTA';
import { pageMetadata } from '../../lib/site.mjs';

export const metadata = pageMetadata({
  title: 'Press',
  description: 'One or two sentences about this page, for Google.',
  path: '/press'
});

export default function Press() {
  return (
    <main id="main">
      <PageIntro eyebrow="Press" title="The headline for this page.">
        <p>A short paragraph under the headline.</p>
      </PageIntro>

      <PageSection
        ground="milk"
        eyebrow="A small label"
        title="A section heading."
        lead="A sentence introducing the section."
      >
        <p>Your content goes here.</p>
      </PageSection>

      <PageSection ground="warm" eyebrow="Another label" title="Another section.">
        <p>More content.</p>
      </PageSection>

      <ClosingCTA />
    </main>
  );
}
```

`ground` must be one of `milk`, `warm` or `forest`. Alternate them the way the example does, so the page matches the rest of the site. Always finish with `<ClosingCTA />` so the page ends on green like every other page.

**Step 2. Add it to the sitemap**, so Google can find it.

Open `app/sitemap.js`. Find the list of pages. Add one line in the same shape as the others:

```
  { path: 'press', changed: '2026-11-01' },
```

Use today's date.

**Step 3. Add a link in the footer**, so visitors can find it.

Open `app/components/Footer.jsx`. Find a line that looks like this:

```
<Link className="footer-nav-link" href="/faq">FAQ</Link>
```

Add one like it, just below:

```
<Link className="footer-nav-link" href="/press">Press</Link>
```

**Step 4. Check it.**

Wait a minute, then open `ighodalolabs.com/press`. Then open `ighodalolabs.com/sitemap.xml` and check your page is listed.

---

## 3. Deploy

Normally you do not have to do anything. Every change committed to the `main` branch on GitHub deploys itself within about a minute.

**To watch a deploy:** open Vercel, choose the project, and look at **Deployments**. The newest one is at the top. Green tick means it worked.

**If a deploy fails:** the site stays on the last working version, so nothing is broken for visitors. Click the failed deployment to see the error, and send it to a developer.

**To undo a change that is already live:** in Vercel, open **Deployments**, find the last one that worked, click the three dots next to it and choose **Promote to Production**. The site goes back to that version straight away. Then fix the text properly in GitHub.

---

## 4. Do not change these without a developer

- Anything in the `app/api` folder. These handle the forms.
- Anything in the `lib` folder except `lib/studio-content.mjs`.
- `next.config.mjs`, `package.json`, `package-lock.json`.
- Anything in the `supabase` folder.
- Environment variables in Vercel. These are the keys for the database, the email service and the spam checks. Changing one wrongly stops every form on the site.

---

## 5. Where everything lives

| What | Where |
|---|---|
| Website text and code | GitHub |
| Hosting and deployment | Vercel |
| Form submissions and uploaded files | Supabase |
| Emails sent by the site | Resend |
| Spam protection on the forms | Cloudflare Turnstile |
| Form rate limiting | Upstash Redis |
| Domain and DNS | the registrar account |

`LAUNCH-RUNBOOK.md` has the details for each one. `docs/INTAKE-OPERATIONS.md` explains how to find and review form submissions.

---

## Questions

**hello@ighodalolabs.com**
