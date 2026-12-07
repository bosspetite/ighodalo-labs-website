// Shared intake schema. Imported by the browser forms and by the server so that
// client and server validation can never drift apart. Keep this file free of
// Node-only imports.

export const APPLICATION_PATHS = ['founder', 'builder', 'community'];
export const INTAKE_PATHS = [...APPLICATION_PATHS, 'contact', 'pod'];
export const FORM_VERSION = 'milestone-2-v1';

export const PATHWAY_LABELS = {
  founder: 'Founder',
  builder: 'Builder',
  community: 'Community / Partner',
  contact: 'Contact enquiry',
  pod: 'Builder Pod'
};

export const POD_PROJECT_TYPES = [
  'AI Agent Production',
  'Legacy Workflow Automation',
  'High-Performance Trading Infrastructure',
  'Data Engineering & Modern Warehousing',
  'Rapid Prototyping for Venture Scale'
];

export const POD_BUDGET_RANGES = [
  '$5,000 to $15,000',
  '$15,000 to $35,000',
  '$35,000 to $75,000',
  '$75,000+',
  'To be scoped together'
];

export const ENTRY_STATES = [
  'Idea',
  'Opportunity',
  'Prototype',
  'Product',
  'Early venture',
  'Existing business',
  'Operating company'
];

export const BUILDER_CAPABILITIES = [
  'Product Architecture',
  'Full-Stack Systems',
  'Interface & Design',
  'AI & Data Systems',
  'Growth Operations',
  'Commercial Strategy',
  'Operations & Finance',
  'Legal & Governance',
  'Research',
  'Sales'
];

export const EXPERIENCE_LEVELS = [
  'Early career, 1 to 2 years',
  'Experienced, 3 to 5 years',
  'Senior, 6 to 9 years',
  'Principal / Lead, 10+ years'
];

export const AVAILABILITY_OPTIONS = [
  'Flexible, up to 5 hours / week',
  'Part-time, 6 to 15 hours / week',
  'Substantial, 16 to 30 hours / week',
  'Full-time venture dedication'
];

export const COMMUNITY_CATEGORIES = [
  { value: 'operations', label: 'Operational & advisory network' },
  { value: 'distribution', label: 'Distribution & commercial access' },
  { value: 'talent', label: 'Builder & engineering talent' },
  { value: 'sector expertise', label: 'Industry domain expertise' },
  { value: 'capital / network', label: 'Strategic investor network' },
  { value: 'Other', label: 'Other' }
];

export const CONTACT_TOPICS = [
  { value: 'general', label: 'General enquiry' },
  { value: 'partner', label: 'Partnering with Ighodalo Labs' },
  { value: 'venture', label: 'A company or opportunity' },
  { value: 'builder', label: 'Working with ventures as a builder' },
  { value: 'media', label: 'Media or speaking' },
  { value: 'other', label: 'Something else' }
];

export const ATTACHMENT_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp'
};
export const ATTACHMENT_ACCEPT = '.pdf,.doc,.docx,.png,.jpg,.jpeg,.webp';
export const ATTACHMENT_HINT = 'PDF, DOC, DOCX, PNG, JPG or WEBP. Maximum 10 MB.';
export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

/*
  What we ask each pathway to attach. A founder has a venture to describe,
  so a deck or one-pager is the useful thing. A builder is offering
  capability, so it is a CV. The wording follows the correction list:
  resume or CV instead of deck or notes, on the builder route.
*/
export const ATTACHMENT_FIELD = {
  founder: {
    label: 'Supporting deck or one-pager (optional)',
    help: 'Anything that explains the venture: a deck, a one-pager, a short write-up.'
  },
  builder: {
    label: 'Resume or CV (optional)',
    help: 'Your CV. Portfolio and work links go in the field above.'
  }
};

export const LIMITS = {
  fullName: 120,
  email: 254,
  location: 160,
  organisation: 160,
  longText: 2000,
  contactMessage: 4000,
  customEntryState: 32,
  links: 10
};

export const MIN_DESCRIPTION = 20;
export const MIN_CONTACT_MESSAGE = 10;

// Pathway specific next steps, shown on the confirmation screen and in the
// acknowledgement email.
/*
  What happens next, in each person's own terms.

  These used to open with what someone was not getting, which read as terms and
  conditions at the moment they had just trusted us with something. The honest
  limits are all still here, because nobody is served by a promise we cannot
  keep. They just come after the welcome rather than instead of it.
*/
export const NEXT_STEPS = {
  founder: [
    'We read every founder application ourselves, along with anything you shared with us.',
    'If there may be a fit, we will email you to arrange a conversation about your company, what is holding it back and what it needs next.',
    'If working together makes sense, we agree the scope, the roles and the next steps with you in writing before any work starts. You will not be surprised by what we are doing or why.'
  ],
  builder: [
    'We look at what you bring, your experience and the time you have, and add you to the Builders Network.',
    'When a venture needs what you do, we will contact you about a specific role inside its Venture Pod.',
    'To be straight with you: joining the network is not employment with Ighodalo Labs and does not guarantee work. Each piece of work is agreed on its own, with its own scope, terms and time commitment.'
  ],
  community: [
    'We look at what your organisation or network brings, and where it could genuinely strengthen a venture or the studio.',
    'If there is a practical fit, we will get in touch to explore it with you.',
    'Anything we take on together is agreed in writing, with a clear scope, before it begins.'
  ],
  contact: [
    'It goes to the team directly. There is no queue and no gatekeeper.',
    'We read every enquiry ourselves, and we reply to the address you gave us whenever there is something worth saying.',
    'If what you need belongs with one of our routes for founders or builders, we will point you there rather than leave you guessing.'
  ],
  pod: [
    'A Senior Project Lead reviews your brief and technical constraints directly.',
    'If there is a fit, we schedule a short scoping call to lock down deliverables, timeline and fixed-scope sprint pricing.',
    'Once agreed in writing, a dedicated Builder Pod deploys on a 2 to 4 week milestone cadence with a single point of accountability.'
  ]
};

const clean = (value, max) => String(value ?? '').trim().slice(0, max);
const singleLine = (value, max) => clean(String(value ?? '').replace(/[\r\n\t]+/g, ' '), max);
const validEmail = value => value.length <= LIMITS.email && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
const consentGiven = value => value === true || value === 'true' || value === 'on';

export function normalizeLinks(value) {
  const items = clean(value, 3000).split(/[\s,]+/).map(item => item.trim()).filter(Boolean);
  if (items.length > LIMITS.links) throw new Error('links');
  return items.map(item => {
    const raw = /^https?:\/\//i.test(item) ? item : `https://${item}`;
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.')) throw new Error('links');
    return url.toString();
  });
}

function validEntryState(value) {
  return ENTRY_STATES.includes(value);
}

/**
 * Validates one intake submission. Never invents or defaults user supplied
 * values: anything missing or invalid produces an error keyed by field name.
 */
export function validateIntake(input = {}, { allowedPaths = INTAKE_PATHS } = {}) {
  const errors = {};
  const path = clean(input.path, 20).toLowerCase();
  const fullName = singleLine(input.fullName, LIMITS.fullName);
  const email = singleLine(input.email, LIMITS.email).toLowerCase();
  const location = singleLine(input.location, LIMITS.location);
  const organisation = singleLine(input.organisation, LIMITS.organisation);
  const consentToContact = consentGiven(input.consentToContact);
  let links = [];

  if (!allowedPaths.includes(path)) errors.path = 'Choose a valid route.';
  if (fullName.length < 2) errors.fullName = 'Enter your full name.';
  if (!validEmail(email)) errors.email = 'Enter a valid email address.';
  try { links = normalizeLinks(input.links); } catch { errors.links = 'Enter valid web addresses, separated by spaces.'; }
  if (!consentToContact) errors.consentToContact = 'Please confirm you are happy for us to contact you.';

  const payload = {};
  if (path === 'founder') {
    payload.description = clean(input.description, LIMITS.longText);
    payload.entryState = singleLine(input.entryState, 40);
    payload.operatingContext = clean(input.operatingContext, LIMITS.longText);
    payload.evidence = clean(input.evidence, LIMITS.longText);
    if (payload.description.length < MIN_DESCRIPTION) errors.description = `Describe what you are building in at least ${MIN_DESCRIPTION} characters.`;
    if (!validEntryState(payload.entryState)) errors.entryState = 'Choose where you are today.';
  }
  if (path === 'builder') {
    payload.primaryCapability = singleLine(input.primaryCapability, 40);
    payload.experience = singleLine(input.experience, 80);
    payload.availability = singleLine(input.availability, 80);
    payload.portfolioLinks = [];
    payload.sprintAvailable = consentGiven(input.sprintAvailable);
    if (!BUILDER_CAPABILITIES.includes(payload.primaryCapability)) errors.primaryCapability = 'Choose your primary capability.';
    if (!EXPERIENCE_LEVELS.includes(payload.experience)) errors.experience = 'Choose your experience level.';
    if (!AVAILABILITY_OPTIONS.includes(payload.availability)) errors.availability = 'Choose your weekly availability.';
    try { payload.portfolioLinks = normalizeLinks(input.portfolioLinks); } catch { errors.portfolioLinks = 'Enter valid web addresses, one per line.'; }
  }
  if (path === 'community') {
    payload.communityName = singleLine(input.communityName, LIMITS.organisation);
    payload.category = singleLine(input.category, 40);
    payload.description = clean(input.communityDescription, LIMITS.longText);
    if (payload.communityName.length < 2) errors.communityName = 'Enter your community or organisation name.';
    if (!COMMUNITY_CATEGORIES.some(option => option.value === payload.category)) errors.category = 'Choose what you bring.';
    if (payload.description.length < MIN_DESCRIPTION) errors.communityDescription = `Describe your community or organisation in at least ${MIN_DESCRIPTION} characters.`;
  }
  if (path === 'contact') {
    payload.topic = singleLine(input.topic, 40);
    payload.message = clean(input.message, LIMITS.contactMessage);
    if (!CONTACT_TOPICS.some(option => option.value === payload.topic)) errors.topic = 'Choose what your enquiry is about.';
    if (payload.message.length < MIN_CONTACT_MESSAGE) errors.message = `Write a message of at least ${MIN_CONTACT_MESSAGE} characters.`;
  }
  if (path === 'pod') {
    payload.projectType = singleLine(input.projectType, 80);
    payload.budgetRange = singleLine(input.budgetRange, 60);
    payload.projectOverview = clean(input.projectOverview, LIMITS.contactMessage);
    if (organisation.length < 2) errors.organisation = 'Enter your company or organisation name.';
    if (!POD_PROJECT_TYPES.includes(payload.projectType)) errors.projectType = 'Choose a project type.';
    if (!POD_BUDGET_RANGES.includes(payload.budgetRange)) errors.budgetRange = 'Choose a budget range.';
    if (payload.projectOverview.length < MIN_DESCRIPTION) errors.projectOverview = `Describe your project in at least ${MIN_DESCRIPTION} characters.`;
  }

  return {
    success: Object.keys(errors).length === 0,
    errors,
    data: { path, fullName, email, location, organisation, links, payload, consentToContact }
  };
}

export function attachmentExtension(name) {
  const parts = String(name ?? '').toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

// Lightweight browser side check. The server repeats this and also verifies the
// file signature.
export function checkAttachmentBasics(file) {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_ATTACHMENT_BYTES) return 'The attachment must be 10 MB or smaller.';
  if (!ATTACHMENT_TYPES[attachmentExtension(file.name)]) return `Attach a supported file: ${ATTACHMENT_HINT}`;
  return null;
}
