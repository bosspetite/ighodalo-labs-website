'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

const base = { path: 'founder', fullName: '', email: '', location: '', links: '', description: '', entryState: '', operatingContext: '', evidence: '', primaryCapability: '', experience: '', availability: '', portfolioLinks: '', communityName: '', category: '', communityDescription: '', consentToContact: false, companyWebsite: '' };
const labels = { founder: 'Founder', builder: 'Builder', community: 'Community' };
const entryStates = ['Idea', 'Opportunity', 'Prototype', 'Product', 'Early Venture', 'Existing Business', 'Operating Company'];
const capabilities = ['Product', 'Frontend', 'Backend', 'Design', 'AI / ML', 'Growth', 'Operations', 'Research', 'Finance', 'Sales', 'Legal', 'Other'];
const categories = ['builder team', 'idea sourcing', 'talent', 'capital / network', 'sector expertise', 'operations', 'finance', 'legal', 'distribution', 'Other'];

function Field({ id, label, error, children, hint }) { return <div className="form-field"><label htmlFor={id}>{label}</label>{children}{hint && <small id={`${id}-hint`}>{hint}</small>}{error && <p className="field-error" id={`${id}-error`}>{error}</p>}</div>; }
const describedBy = (id, errors, hint = false) => [hint ? `${id}-hint` : '', errors[id] ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined;

export default function ApplicationForm({ initialPath, turnstileSiteKey, isDevelopment }) {
  const [values, setValues] = useState({ ...base, path: initialPath });
  const [attachment, setAttachment] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '' });
  const [turnstileToken, setTurnstileToken] = useState('');
  const idempotencyKey = useRef(globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    window.onIghodaloTurnstile = token => setTurnstileToken(token);
    window.onIghodaloTurnstileExpired = () => setTurnstileToken('');
    return () => { delete window.onIghodaloTurnstile; delete window.onIghodaloTurnstileExpired; };
  }, []);

  const set = event => { const { name, value, type, checked } = event.target; setValues(current => ({ ...current, [name]: type === 'checkbox' ? checked : value })); setErrors(current => ({ ...current, [name]: undefined })); };

  async function submit(event) {
    event.preventDefault();
    if (status.state === 'submitting') return;
    setStatus({ state: 'submitting', message: 'Submitting your application.' });
    setErrors({});
    const data = new FormData();
    Object.entries(values).forEach(([key, value]) => data.set(key, String(value)));
    data.set('consentToContact', values.consentToContact ? 'true' : 'false');
    data.set('turnstileToken', turnstileToken);
    if (attachment) data.set('attachment', attachment);
    try {
      const result = await fetch('/api/applications', { method: 'POST', headers: { 'Idempotency-Key': idempotencyKey.current }, body: data });
      const body = await result.json().catch(() => ({}));
      if (!result.ok) {
        setErrors(body.errors || {});
        setStatus({ state: 'error', message: body.message || 'We could not complete the application. Your entries are still here. Please try again.' });
        return;
      }
      setStatus({ state: body.notificationPending ? 'stored-warning' : 'success', message: body.message });
    } catch {
      setStatus({ state: 'error', message: 'The connection was interrupted. Your entries are still here. Please try again.' });
    }
  }

  const commonInput = (name, type = 'text') => ({ id: name, name, type, value: values[name], onChange: set, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': describedBy(name, errors) });
  const done = status.state === 'success' || status.state === 'stored-warning';

  return <section className="form-section"><div className="shell form-shell">
    <div className="form-aside"><p className="eyebrow">Your application</p><h2>Start from where you are.</h2><p>We review the venture, capability, or connection you bring. You do not need to fit a single starting point.</p><div className="form-progress"><span className="active">01 Your path</span><span>02 About you</span><span>03 Context</span><span>04 Final details</span></div></div>
    <div className="application-form-wrap">
      {done ? <div className={`submission-result ${status.state}`} role="status"><p className="eyebrow">Application received</p><h2>Thank you for building with intent.</h2><p>{status.message}</p><Link className="text-link" href="/">Return home ↗</Link></div> : <form className="application-form" onSubmit={submit} noValidate>
        <fieldset className="path-fieldset"><legend>Choose your application path</legend><div className="path-options">{Object.entries(labels).map(([value, label]) => <label className={values.path === value ? 'path-radio selected' : 'path-radio'} key={value}><input type="radio" name="path" value={value} checked={values.path === value} onChange={set} /><span>{label}</span></label>)}</div>{errors.path && <p className="field-error">{errors.path}</p>}</fieldset>
        <fieldset><legend>Your details</legend><div className="form-grid">
          <Field id="fullName" label="Full name" error={errors.fullName}><input {...commonInput('fullName')} autoComplete="name" maxLength={120} required /></Field>
          <Field id="email" label="Email address" error={errors.email}><input {...commonInput('email', 'email')} autoComplete="email" maxLength={254} required /></Field>
          <Field id="location" label="Location, optional" error={errors.location}><input {...commonInput('location')} autoComplete="country-name" maxLength={160} /></Field>
          <Field id="links" label="Useful links, optional" error={errors.links} hint="One complete web address per line."><textarea id="links" name="links" value={values.links} onChange={set} rows={3} aria-invalid={Boolean(errors.links)} aria-describedby={describedBy('links', errors, true)} /></Field>
        </div></fieldset>

        {values.path === 'founder' && <fieldset><legend>Current venture context</legend>
          <Field id="description" label="Describe the venture, business, company, idea, or opportunity in detail" error={errors.description} hint={`Minimum 200 characters (${values.description.length}/200 characters entered).`}><textarea id="description" name="description" value={values.description} onChange={set} rows={5} minLength={200} maxLength={2000} required aria-invalid={Boolean(errors.description)} aria-describedby={describedBy('description', errors, true)} /></Field>
          <Field id="entryState" label="Entry State" error={errors.entryState}><select id="entryState" name="entryState" value={values.entryState} onChange={set} required aria-invalid={Boolean(errors.entryState)} aria-describedby={describedBy('entryState', errors)}><option value="">Choose the current state</option>{entryStates.map(item => <option key={item}>{item}</option>)}</select></Field>
          <Field id="operatingContext" label="Current customers, revenue, team, or operating context, optional" error={errors.operatingContext}><textarea id="operatingContext" name="operatingContext" value={values.operatingContext} onChange={set} rows={4} maxLength={2000} /></Field>
          <Field id="evidence" label="Evidence, constraints, or questions so far, optional" error={errors.evidence}><textarea id="evidence" name="evidence" value={values.evidence} onChange={set} rows={4} maxLength={2000} /></Field>
        </fieldset>}

        {values.path === 'builder' && <fieldset><legend>Your hands-on capability</legend><div className="form-grid">
          <Field id="primaryCapability" label="Primary capability" error={errors.primaryCapability}><select id="primaryCapability" name="primaryCapability" value={values.primaryCapability} onChange={set} required aria-invalid={Boolean(errors.primaryCapability)} aria-describedby={describedBy('primaryCapability', errors)}><option value="">Choose a capability</option>{capabilities.map(item => <option key={item}>{item}</option>)}</select></Field>
          <Field id="experience" label="Experience" error={errors.experience}><select id="experience" name="experience" value={values.experience} onChange={set} required aria-invalid={Boolean(errors.experience)} aria-describedby={describedBy('experience', errors)}><option value="">Choose a level</option><option>Early career, up to 2 years</option><option>Experienced, 3 to 5 years</option><option>Senior, 6 to 9 years</option><option>Expert, 10 or more years</option></select></Field>
          <Field id="availability" label="Availability" error={errors.availability}><select id="availability" name="availability" value={values.availability} onChange={set} required aria-invalid={Boolean(errors.availability)} aria-describedby={describedBy('availability', errors)}><option value="">Choose weekly hours</option><option>Up to 5 hours</option><option>6 to 10 hours</option><option>11 to 20 hours</option><option>More than 20 hours</option></select></Field>
          <Field id="portfolioLinks" label="Portfolio or work links, optional" error={errors.portfolioLinks} hint="One complete web address per line."><textarea id="portfolioLinks" name="portfolioLinks" value={values.portfolioLinks} onChange={set} rows={3} aria-invalid={Boolean(errors.portfolioLinks)} aria-describedby={describedBy('portfolioLinks', errors, true)} /></Field>
        </div></fieldset>}

        {values.path === 'community' && <fieldset><legend>Your community</legend>
          <Field id="communityName" label="Community or team name" error={errors.communityName}><input {...commonInput('communityName')} maxLength={160} required /></Field>
          <Field id="category" label="What do you bring?" error={errors.category}><select id="category" name="category" value={values.category} onChange={set} required aria-invalid={Boolean(errors.category)} aria-describedby={describedBy('category', errors)}><option value="">Choose a category</option>{categories.map(item => <option key={item}>{item}</option>)}</select></Field>
          <Field id="communityDescription" label="Detailed description" error={errors.communityDescription} hint={`Minimum 200 characters (${values.communityDescription.length}/200 characters entered).`}><textarea id="communityDescription" name="communityDescription" value={values.communityDescription} onChange={set} rows={5} minLength={200} maxLength={2000} required aria-invalid={Boolean(errors.communityDescription)} aria-describedby={describedBy('communityDescription', errors, true)} /></Field>
        </fieldset>}

        <fieldset><legend>Attachment and consent</legend>
          <Field id="attachment" label="Attachment, optional" error={errors.attachment} hint="PDF, DOC, or DOCX. Maximum 10 MB."><input id="attachment" name="attachment" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={event => { setAttachment(event.target.files?.[0] || null); setErrors(current => ({ ...current, attachment: undefined })); }} aria-invalid={Boolean(errors.attachment)} aria-describedby={describedBy('attachment', errors, true)} /></Field>
          <label className="consent"><input type="checkbox" name="consentToContact" checked={values.consentToContact} onChange={set} required aria-invalid={Boolean(errors.consentToContact)} aria-describedby={errors.consentToContact ? 'consentToContact-error' : 'consent-copy'} /><span id="consent-copy">I consent to Ighodalo Labs contacting me about this application. I have read the <Link href="/privacy">privacy policy</Link>.</span></label>{errors.consentToContact && <p className="field-error" id="consentToContact-error">{errors.consentToContact}</p>}
          <div className="honeypot" aria-hidden="true"><label htmlFor="companyWebsite">Company website</label><input id="companyWebsite" name="companyWebsite" value={values.companyWebsite} onChange={set} tabIndex={-1} autoComplete="off" /></div>
          {turnstileSiteKey ? <><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" /><div className="cf-turnstile" data-sitekey={turnstileSiteKey} data-callback="onIghodaloTurnstile" data-expired-callback="onIghodaloTurnstileExpired" /></> : null}
        </fieldset>
        <div className="form-action-wrap">
          {status.message ? <div className={`form-status ${status.state}`} aria-live="polite">{status.message}</div> : null}
          <button className="button submit-button" type="submit" disabled={status.state === 'submitting'}>{status.state === 'submitting' ? 'Submitting…' : `Submit ${labels[values.path]} application →`}</button>
          <p className="form-action-note">🔒 Direct submission to Ighodalo Labs · Private &amp; encrypted</p>
        </div>
      </form>}
    </div>
  </div></section>;
}
