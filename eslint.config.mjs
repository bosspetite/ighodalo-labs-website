import { FlatCompat } from '@eslint/eslintrc';

/*
  Next 16 removed `next lint`, so ESLint is configured directly. The flat
  config is the supported shape from Next 15 onwards.

  core-web-vitals is deliberately the whole rule set: it covers the rules of
  hooks, invalid next/image and next/link usage, and the accessibility checks,
  which is what actually catches bugs. No style rules, because this codebase
  has no agreed style and arguing about it now would add noise without
  catching anything.

  design/ is excluded. It is brand material and a component gallery that the
  app never imports, and it is already excluded from the deploy.
*/
const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

export default [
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
  ...compat.extends('next/core-web-vitals')
];
