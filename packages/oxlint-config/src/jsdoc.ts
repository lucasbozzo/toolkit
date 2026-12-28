import { fileURLToPath } from 'node:url'
import type { OxlintConfig } from 'oxlint'

/**
 * Returns the preset that permits only JSDoc comments, on declarations, without types.
 * Use it for TypeScript.
 */
export function jsdoc(): OxlintConfig {
  return {
    plugins: ['jsdoc'],
    jsPlugins: [{ name: 'jsdoc-js', specifier: eslintPluginJsdocPath() }],
    rules: {
      'jsdoc-js/check-param-names': ['error', { disableMissingParamChecks: true }],
      'jsdoc-js/convert-to-jsdoc-comments': [
        'error',
        { contexts: ['any'], contextsBeforeAndAfter: ['any'], enableFixer: false },
      ],
      'jsdoc-js/informative-docs': 'error',
      'jsdoc-js/no-restricted-syntax': [
        'error',
        {
          contexts: ['ExpressionStatement', 'IfStatement', 'ReturnStatement'].map((context) => ({
            context,
            comment: 'JsdocBlock',
            message: 'JSDoc documents a declaration, not a statement.',
          })),
        },
      ],
      'jsdoc-js/no-types': 'error',
      'jsdoc/check-tag-names': ['error', { typed: true }],
      'jsdoc/empty-tags': 'error',
      'jsdoc/no-bad-blocks': 'error',
      'jsdoc/no-blank-blocks': 'error',
      'no-inline-comments': 'error',
    },
  }
}

/**
 * The absolute path of the plugin. oxlint resolves a package name from the configuration file
 * of the consumer, which cannot see the dependencies of this package.
 */
function eslintPluginJsdocPath(): string {
  return fileURLToPath(import.meta.resolve('eslint-plugin-jsdoc'))
}
