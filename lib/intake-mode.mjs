// Centralized intake mode helper
// Supported values: 'prelaunch' (default) and 'open'

export function getIntakeMode() {
  const mode = process.env.NEXT_PUBLIC_INTAKE_MODE || process.env.INTAKE_MODE;
  return mode === 'open' ? 'open' : 'prelaunch';
}

export function isPrelaunch() {
  return getIntakeMode() === 'prelaunch';
}

export const INTAKE_MODE_COPY = {
  prelaunch: {
    heroEyebrow: 'Venture intake opens January 2027',
    headerButton: 'Register interest',
    founderCTA: 'Register as a founder',
    founderSubmitButton: 'Register interest',
    founderStatusLabel: 'Opens January 2027',
    founderSuccessMessage: 'Thank you for telling us about your company. Your interest is registered. Venture intake opens with our launch in January 2027, and we will come back to you then.',
    founderSuccessTitle: 'Thank you, your interest is registered.',
    founderAfterApply: 'We will come back to you when venture intake opens in January 2027.'
  },
  open: {
    heroEyebrow: 'Open for applications',
    headerButton: 'Apply',
    founderCTA: 'Apply as a founder',
    founderSubmitButton: 'Submit application',
    founderStatusLabel: 'Open for applications',
    founderSuccessMessage: 'Thank you for trusting us with this. We read applications as they come in, and we will be in touch.',
    founderSuccessTitle: 'Thank you, your application is in.',
    founderAfterApply: 'We read every application ourselves and email you if there may be a fit.'
  }
};
