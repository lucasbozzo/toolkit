## Tree shaking

Everything in this repository MUST be tree shakeable: a consumer's bundle contains only the code that it uses. A change is done when this is true for each export that it adds or changes.

- Publish ES modules only, and set `"sideEffects": false` in each `package.json`.
- Use named exports, and give each entry point its own path in `exports`.
- Write no barrel files (modules that only re-export). Point each path in `exports` at the module that declares the code, and import from that module.
- Keep the top level of a module free of side effects: do the work inside functions.
- Prove it: bundle one import of the export and read the output.

## Commits

Use Conventional Commits. release-please reads the type to set the next version and to write the changelog, so use `feat` or `fix` only for a change that a consumer can see.
