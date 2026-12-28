import type { OxlintConfig } from 'oxlint'

/** Returns the preset for React in the browser: the rules of hooks and accessibility. */
export function react(): OxlintConfig {
  return {
    plugins: ['react', 'jsx-a11y'],
    rules: {
      'jsx-a11y/prefer-tag-over-role': 'error',
      'react/rules-of-hooks': 'error',
    },
  }
}
