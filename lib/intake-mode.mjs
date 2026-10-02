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
    founderSuccessMessage: 'Thank you. Your interest is registered. Venture intake opens at our launch in January 2027. We will be in touch when it opens.',
    founderSuccessTitle: 'Interest registered.',
    founderAfterApply: 'We will be in touch when venture intake opens in January 2027.'
  },
  open: {
    heroEyebrow: 'Open for applications',
    headerButton: 'Apply',
    founderCTA: 'Apply as a founder',
    founderSubmitButton: 'Submit application',
    founderStatusLabel: 'Open for applications',
    founderSuccessMessage: 'Application received. We review on a rolling basis and will be in touch.',
    founderSuccessTitle: 'Application received.',
    founderAfterApply: 'We review every application ourselves and email you if there may be a fit.'
  }
};
