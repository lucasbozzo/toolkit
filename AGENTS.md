## Tree shaking

Everything in this repository MUST be tree shakeable: a consumer's bundle contains only the code that it uses. A change is done when this is true for each export that it adds or changes.

- Publish ES modules only, and set `"sideEffects": false` in each `package.json`.
- Use named exports, and give each entry point its own path in `exports`.
- Keep the top level of a module free of side effects: do the work inside functions.
- Prove it: bundle one import of the export and read the output.
