# Intake operations: how we know someone applied or reached out

**Short answer:** every Founder, Builder, Community / Partner application and every contact form enquiry is saved as one record in Supabase with a reference number such as `ILF-000042`. Two things happen straight away:

1. An email lands in **hello@ighodalolabs.com** with the reference, the person's details, their answers, and how to open the record.
2. The applicant gets a confirmation email with the same reference and what happens next.

If an email ever fails, the record is still saved and it shows up in the **attention list** described below. Nothing is lost because an email did not arrive.

You do not need to be technical to follow this guide. You only need a Supabase login for the website project.

---

## 1. Get access (once)

Ask the project owner to invite you to the website's Supabase project (Supabase Dashboard > Project Settings > Team). Use your own login. Do not share logins.

## 2. The three lists you will use

Open the project, then **Table Editor** in the left menu. In the schema list at the top left keep `public` selected. You will see:

| Name | What it shows | When to use it |
|---|---|---|
| `intake_inbox` | Everything still open (status new, in review or contacted), newest first | Daily. "Who is waiting on us?" |
| `intake_attention` | Anything that needs a human: failed emails, stuck uploads, items left new for 5 days, items with no status change for 14 days | Daily. Should normally be empty. |
| `intake_register` | Every submission ever received, any status | "Did X ever apply?", counting, history |
| `applications` | The full record. **This is where you edit.** | Opening and updating a submission |
| `application_status_events` | Automatic history of every status and owner change | "Who moved this and when?" |

The three `intake_` lists are read only. Changes are always made in `applications`.

## 3. Which route did they use?

The `pathway` column in the lists, or `application_path` in `applications`, tells you. The reference prefix tells you too:

| Prefix | Pathway |
|---|---|
| `ILF` | Founder |
| `ILB` | Builder |
| `ILC` | Community / Partner |
| `ILQ` | Contact enquiry |

## 4. Open a submission

1. Open `applications`.
2. Use **Filter** > `reference` > `equals` > paste the reference, for example `ILB-000017`. You can also filter by `email`.
3. Click the row, or the expand icon at the left of the row, to see every field in a side panel.

Where the answers are:

| Pathway | Fields |
|---|---|
| Founder | `entry_state`, `venture_description`, `venture_context`, `evidence_constraints_questions`, `links` |
| Builder | `builder_capability`, `builder_experience`, `builder_availability`, `builder_portfolio_links`, `links` |
| Community / Partner | `community_name`, `community_contribution`, `community_description`, `links` |
| Contact | `organisation`, `contact_topic`, `contact_message` |

Common to all: `full_name`, `email`, `location`, `created_at` (when they submitted, in UTC), `consent_version` (the privacy notice version they agreed to).

## 5. View or download an attachment

1. In the record, copy the value of `attachment_path`, for example `applications/7f1c.../3a9e....pdf`. The original file name is in `attachment_original_name`.
2. Go to **Storage** in the left menu and open the `application-attachments` bucket.
3. Open the `applications` folder, then the folder with the same id, and click the file.
4. Use **Download**. If you need to send someone a link, use **Get URL** and pick a short expiry. Never make the bucket public.

Attachments are private. They cannot be opened from a public web address.

## 6. Take ownership, change status, record next step and notes

In `applications`, click the cell to edit it, then **Save**:

| Field | What to put |
|---|---|
| `review_owner` | Your name. **Set this first**, before changing status, so the history records who acted. |
| `review_status` | One of the six statuses below |
| `next_step` | One short line, for example `Intro call booked 24 Sep` or `Waiting for deck` |
| `internal_notes` | Anything the team should know. Never shared with the applicant. |

Status meanings:

| Status | Meaning |
|---|---|
| `new` | Nobody has looked at it yet (every submission starts here) |
| `in_review` | Someone owns it and is assessing it |
| `contacted` | We have replied or reached out to the person |
| `progressed` | It moved to a real next step: a call, a match to a venture Pod, a partnership conversation, or acceptance. Describe which in `next_step`. |
| `declined` | Not a fit. We have told them. |
| `archived` | Closed with no further action, for example spam, duplicate or a resolved enquiry |

Automatic fields you do not edit:
- `reviewed_at` is set the first time the status moves away from `new`.
- `status_changed_at` is set on every status change.
- Every status or owner change adds a row to `application_status_events`, with the old and new status, the owner at the time, and the time.

## 7. Failed emails and anything needing attention

Open `intake_attention`. The `attention_reason` column says what is wrong:

| Reason | What to do |
|---|---|
| Labs notification email failed | Nothing is lost. Open the record and review it as normal. Tell the developer if this repeats, because the email provider may need attention. |
| Applicant acknowledgement email failed | Email the applicant from hello@ighodalolabs.com, quoting their reference, to confirm receipt. Then set `acknowledgement_status` to `sent` so it leaves the list. |
| Attachment upload failed | The applicant saw an error and was asked to try again. Search `intake_register` for the same email: there is usually a later successful submission. If there is, set this row's `review_status` to `archived`. |
| Submission did not finish processing | Treat it like an attachment failure. |
| Still new after 5 days | Someone needs to take ownership. |
| No status change for 14 days | Check whether the next step happened and update the record. |

Other technical columns you may see: `notification_status` and `acknowledgement_status` (`pending`, `sent`, `failed`, or `not_sent` for records created before acknowledgements existed), with `_attempts` and `_last_error` alongside them.

## 8. Daily routine (5 minutes)

1. Check the hello@ighodalolabs.com inbox for new intake emails.
2. Open `intake_attention` and clear anything listed.
3. Open `intake_inbox`, filter `review_status` = `new`, and give each one an owner.
4. Owners update status, next step and notes as they act.

## 9. Things not to do

- Do not delete rows. Use `archived`.
- Do not edit applicant answers, `reference`, `consent_version`, `created_at` or `idempotency_key`.
- Do not paste applicant data into public places, analytics or shared chats.
- Do not make the `application-attachments` bucket public.
