import crypto from 'node:crypto';

export const PATHS = ['founder', 'builder', 'community'];
export const FORM_VERSION = 'phase-2-v1';
export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
export const isHoneypotClean = value => String(value ?? '').trim() === '';

const entryStates = ['Idea', 'Opportunity', 'Prototype', 'Product', 'Early Venture', 'Existing Business', 'Operating Company'];
const builderCapabilities = ['Product', 'Frontend', 'Backend', 'Design', 'AI / ML', 'Growth', 'Operations', 'Research', 'Finance', 'Sales', 'Legal', 'Other'];
const communityCategories = ['builder team', 'idea sourcing', 'talent', 'capital / network', 'sector expertise', 'operations', 'finance', 'legal', 'distribution', 'Other'];

const clean = (value, max = 500) => String(value ?? '').trim().slice(0, max);
const validEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;

export function normalizeLinks(value) {
  const lines = clean(value, 3000).split(/\r?\n/).map(item => item.trim()).filter(Boolean);
  if (lines.length > 10) throw new Error('links');
  return lines.map(item => {
    const url = new URL(item);
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error('links');
    return url.toString();
  });
}

export function validateApplication(input) {
  const errors = {};
  const path = clean(input.path, 20).toLowerCase();
  const fullName = clean(input.fullName, 120);
  const email = clean(input.email, 254).toLowerCase();
  const location = clean(input.location, 160);
  let links = [];
  if (!PATHS.includes(path)) errors.path = 'Choose a valid application path.';
  if (fullName.length < 2) errors.fullName = 'Enter your full name.';
  if (!validEmail(email)) errors.email = 'Enter a valid email address.';
  try { links = normalizeLinks(input.links); } catch { errors.links = 'Enter valid web links, one per line.'; }
  if (input.consentToContact !== true && input.consentToContact !== 'true' && input.consentToContact !== 'on') errors.consentToContact = 'Consent is required to submit an application.';

  const payload = {};
  if (path === 'founder') {
    payload.description = clean(input.description, 2000);
    payload.entryState = clean(input.entryState, 40);
    payload.operatingContext = clean(input.operatingContext, 2000);
    payload.evidence = clean(input.evidence, 2000);
    if (payload.description.length < 200) errors.description = 'Please provide at least 200 characters describing your venture.';
    if (!entryStates.includes(payload.entryState)) errors.entryState = 'Choose the current entry state.';
  }
  if (path === 'builder') {
    payload.primaryCapability = clean(input.primaryCapability, 40);
    payload.experience = clean(input.experience, 80);
    payload.availability = clean(input.availability, 80);
    payload.portfolioLinks = clean(input.portfolioLinks, 2000);
    if (!builderCapabilities.includes(payload.primaryCapability)) errors.primaryCapability = 'Choose your primary capability.';
    if (!payload.experience) errors.experience = 'Tell us your level of experience.';
    if (!payload.availability) errors.availability = 'Choose your weekly availability.';
    if (payload.portfolioLinks) { try { normalizeLinks(payload.portfolioLinks); } catch { errors.portfolioLinks = 'Enter valid portfolio links, one per line.'; } }
  }
  if (path === 'community') {
    payload.communityName = clean(input.communityName, 160);
    payload.category = clean(input.category, 40);
    payload.description = clean(input.communityDescription, 2000);
    if (!payload.communityName) errors.communityName = 'Enter the community or team name.';
    if (!communityCategories.includes(payload.category)) errors.category = 'Choose what you bring.';
    if (payload.description.length < 200) errors.communityDescription = 'Please provide at least 200 characters describing your community.';
  }

  return { success: Object.keys(errors).length === 0, errors, data: { path, fullName, email, location, links, payload, consentToContact: true } };
}

export async function validateAttachment(file) {
  if (!file || file.size === 0) return { ok: true, attachment: null };
  if (file.size > MAX_ATTACHMENT_BYTES) return { ok: false, code: 'attachment_size', message: 'The attachment must be 10 MB or smaller.' };
  const originalName = clean(file.name, 180).replace(/[^a-zA-Z0-9._ -]/g, '_');
  const extension = originalName.split('.').pop()?.toLowerCase();
  const allowed = {
    pdf: ['application/pdf'],
    doc: ['application/msword', 'application/octet-stream'],
    docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/octet-stream'],
    png: ['image/png', 'application/octet-stream'],
    jpg: ['image/jpeg', 'image/pjpeg', 'application/octet-stream'],
    jpeg: ['image/jpeg', 'image/pjpeg', 'application/octet-stream'],
    webp: ['image/webp', 'application/octet-stream']
  };
  if (!allowed[extension]) return { ok: false, code: 'attachment_type', message: 'Attach a PDF, DOC, DOCX, PNG, or JPG file only.' };
  if (file.type && !allowed[extension].includes(file.type)) return { ok: false, code: 'attachment_type', message: 'Attach a PDF, DOC, DOCX, PNG, or JPG file only.' };
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const pdf = bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  const ole = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1].every((b, i) => bytes[i] === b);
  const zip = bytes[0] === 0x50 && bytes[1] === 0x4b && [0x03, 0x05, 0x07].includes(bytes[2]);
  const png = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  const jpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
  const signatureValid =
    (extension === 'pdf' && pdf) ||
    (extension === 'doc' && ole) ||
    (extension === 'docx' && zip) ||
    (extension === 'png' && png) ||
    ((extension === 'jpg' || extension === 'jpeg') && jpeg) ||
    (extension === 'webp' && webp);
  if (!signatureValid) return { ok: false, code: 'attachment_signature', message: 'The attachment does not match its declared file type.' };
  return { ok: true, attachment: { file, originalName, extension, contentType: file.type || 'application/octet-stream' } };
}

export function consentVersion() {
  return clean(process.env.CONSENT_VERSION, 80) || 'privacy-2026-08-31';
}

export function privateAttachmentPath(applicationId, extension) {
  return `applications/${applicationId}/${crypto.randomUUID()}.${extension}`;
}

export function safeLog({ requestId, outcome, code = null }) {
  console.info(JSON.stringify({ requestId, route: '/api/applications', outcome, code }));
}
