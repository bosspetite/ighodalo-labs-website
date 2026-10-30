import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

/*
  Next 16 removed `next lint`, so ESLint is configured directly here.

  This file used to wrap the Next rules in FlatCompat. That was wrong twice
  over. eslint-config-next 16 already ships a native flat config array, so the
  compatibility layer was not needed, and running the modern config through the
  old eslintrc validator crashed ESLint outright with a circular structure
  error. That crash is why the CI lint step reported nothing for four days
  while still showing a green tick. Importing the flat config directly is both
  correct and simpler. Code Review #24.

  core-web-vitals is deliberately the whole rule set: it covers the rules of
  hooks, invalid next/image and next/link usage, and the accessibility checks,
  which is what actually catches bugs. No style rules, because this codebase
  has no agreed style and arguing about it now would add noise without
  catching anything.

  design/ is excluded. It is brand material and a component gallery that the
  app never imports, and it is already excluded from the deploy.
*/

const config = [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'design/**',
      'public/**',
      'supabase/**',
      'next-env.d.ts'
    ]
  },
  ...nextCoreWebVitals
];

export default config;
