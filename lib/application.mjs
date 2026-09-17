import crypto from 'node:crypto';
import { APPLICATION_PATHS, ATTACHMENT_HINT, ATTACHMENT_TYPES, attachmentExtension, FORM_VERSION, MAX_ATTACHMENT_BYTES, normalizeLinks, validateIntake } from './intake-schema.mjs';

export { FORM_VERSION, MAX_ATTACHMENT_BYTES, normalizeLinks, validateIntake };
export const PATHS = APPLICATION_PATHS;
export const isHoneypotClean = value => String(value ?? '').trim() === '';

// Application routes only accept Founder, Builder and Community submissions.
export const validateApplication = input => validateIntake(input, { allowedPaths: APPLICATION_PATHS });

// Browsers report inconsistent MIME types (DOCX is often sent as zip or
// octet-stream), so the declared type is only screened here. The stored type is
// always the canonical type for the verified extension and signature.
const acceptedDeclaredTypes = {
  pdf: ['application/pdf', 'application/octet-stream'],
  doc: ['application/msword', 'application/octet-stream'],
  docx: [ATTACHMENT_TYPES.docx, 'application/zip', 'application/x-zip-compressed', 'application/octet-stream'],
  png: ['image/png', 'application/octet-stream'],
  jpg: ['image/jpeg', 'image/pjpeg', 'application/octet-stream'],
  jpeg: ['image/jpeg', 'image/pjpeg', 'application/octet-stream'],
  webp: ['image/webp', 'application/octet-stream']
};

const typeError = { ok: false, code: 'attachment_type', message: `Attach a supported file: ${ATTACHMENT_HINT}` };

export async function validateAttachment(file) {
  if (!file || typeof file === 'string' || file.size === 0) return { ok: true, attachment: null };
  if (file.size > MAX_ATTACHMENT_BYTES) return { ok: false, code: 'attachment_size', message: 'The attachment must be 10 MB or smaller.' };
  const originalName = String(file.name ?? '').trim().slice(0, 180).replace(/[^a-zA-Z0-9._ -]/g, '_');
  const extension = attachmentExtension(originalName);
  if (!ATTACHMENT_TYPES[extension]) return typeError;
  if (file.type && !acceptedDeclaredTypes[extension].includes(file.type)) return typeError;
  const bytes = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const starts = signature => signature.every((byte, index) => bytes[index] === byte);
  const signatures = {
    pdf: starts([0x25, 0x50, 0x44, 0x46]),
    doc: starts([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]),
    docx: bytes[0] === 0x50 && bytes[1] === 0x4b && [0x03, 0x05, 0x07].includes(bytes[2]),
    png: starts([0x89, 0x50, 0x4e, 0x47]),
    jpg: starts([0xff, 0xd8, 0xff]),
    webp: starts([0x52, 0x49, 0x46, 0x46]) && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  };
  signatures.jpeg = signatures.jpg;
  if (!signatures[extension]) return { ok: false, code: 'attachment_signature', message: 'The attachment does not match its file type.' };
  return { ok: true, attachment: { file, originalName, extension, contentType: ATTACHMENT_TYPES[extension], size: file.size } };
}

// A stable hash of what the applicant submitted. Used to stop a retry with an
// old idempotency key from silently returning a record with different content.
export function submissionFingerprint(data, attachment) {
  const canonical = JSON.stringify({ data, attachment: attachment ? { name: attachment.originalName, size: attachment.size } : null });
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function consentVersion() {
  return String(process.env.CONSENT_VERSION ?? '').trim().slice(0, 80) || '2026-09';
}

export function privateAttachmentPath(applicationId, extension) {
  return `applications/${applicationId}/${crypto.randomUUID()}.${extension}`;
}

export function safeLog({ requestId, route = '/api/applications', outcome, code = null, reference = null }) {
  console.info(JSON.stringify({ requestId, route, outcome, code, reference }));
}
