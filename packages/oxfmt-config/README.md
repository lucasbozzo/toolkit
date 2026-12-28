# @lucasbozzo/oxfmt-config

Split presets for [oxfmt](https://oxc.rs/docs/guide/usage/formatter/config).

| Import | Export | Contents |
|---|---|---|
| `@lucasbozzo/oxfmt-config/base` | `base()` | No semicolons, single quotes, sorted imports |
| `@lucasbozzo/oxfmt-config/tanstack` | `tanstackIgnorePatterns` | Generated files of TanStack Router |

## Use

oxfmt has no `extends`, so spread the preset. Create `oxfmt.config.ts` and delete `.oxfmtrc.json`:

```ts
import { base } from '@lucasbozzo/oxfmt-config/base'
import { tanstackIgnorePatterns } from '@lucasbozzo/oxfmt-config/tanstack'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...base(),
  ignorePatterns: [...tanstackIgnorePatterns],
})
```

A TypeScript configuration needs Node.js 22.18 or later.

## Install

The two sources and the token setup are the same as for [`vite-plugin-portless`](../vite-plugin-portless/README.md#install).

From GitHub Packages:

```bash
pnpm add -D @lucasbozzo/oxfmt-config oxfmt
```
