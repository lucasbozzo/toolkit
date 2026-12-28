# @lucasbozzo/oxlint-config

Split presets for [oxlint](https://oxc.rs/docs/guide/usage/linter/config).

| Import | Export | Contents |
|---|---|---|
| `@lucasbozzo/oxlint-config/base` | `base()` | General plugins, with correctness rules as errors |
| `@lucasbozzo/oxlint-config/jsdoc` | `jsdoc()` | Comments are JSDoc only, on declarations, without types |
| `@lucasbozzo/oxlint-config/react` | `react()` | Rules of hooks and accessibility |
| `@lucasbozzo/oxlint-config/tanstack` | `tanstackIgnorePatterns` | Generated files of TanStack Router |

## Use

Create `oxlint.config.ts` and delete `.oxlintrc.json`:

```ts
import { base } from '@lucasbozzo/oxlint-config/base'
import { jsdoc } from '@lucasbozzo/oxlint-config/jsdoc'
import { react } from '@lucasbozzo/oxlint-config/react'
import { tanstackIgnorePatterns } from '@lucasbozzo/oxlint-config/tanstack'
import { defineConfig } from 'oxlint'

export default defineConfig({
  extends: [base(), jsdoc(), react()],
  env: { browser: true, node: true },
  ignorePatterns: [...tanstackIgnorePatterns],
})
```

Your `rules` and `overrides` have priority over the presets.

oxlint does not inherit `env`, `globals`, `settings` or `ignorePatterns` through `extends`. Set them in your root configuration.

A TypeScript configuration needs Node.js 22.18 or later.

## Install

The two sources and the token setup are the same as for [`vite-plugin-portless`](../vite-plugin-portless/README.md#install).

From GitHub Packages:

```bash
pnpm add -D @lucasbozzo/oxlint-config oxlint
```
