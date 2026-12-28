import type { OxfmtConfig } from 'oxfmt'

/** Returns the options for all projects. oxfmt has no `extends`, so spread them into the configuration. */
export function base(): OxfmtConfig {
  return {
    semi: false,
    singleQuote: true,
    sortImports: true,
  }
}
