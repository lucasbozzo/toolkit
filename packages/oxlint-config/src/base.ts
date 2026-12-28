import type { OxlintConfig } from 'oxlint'

/** Returns the preset for all projects: each correctness rule of the general plugins is an error. */
export function base(): OxlintConfig {
  return {
    plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import'],
    categories: { correctness: 'error' },
  }
}
