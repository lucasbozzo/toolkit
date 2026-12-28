# @lucasbozzo/vite-plugin-portless

A Vite plugin that adds the [portless](https://www.npmjs.com/package/portless) URL to the list that Vite prints when the dev server starts:

```
  ➜  Portless: https://my-app.localhost
  ➜  Local:   http://localhost:4321/
```

## Use

Add the plugin to `vite.config.ts`:

```ts
import { portlessUrl } from '@lucasbozzo/vite-plugin-portless'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [portlessUrl()],
})
```

Start the dev server through portless:

```json
{ "scripts": { "dev": "portless run vite dev" } }
```

portless sets `PORTLESS_URL`. If the variable is unset, the plugin changes nothing. A build does not use the plugin.

The plugin needs Vite 8.

## Install

The package is not published, and the channel is not chosen yet. The repository is private, so each option needs a credential.

| | GitHub Packages | Private npm account | Git dependency |
|---|---|---|---|
| Cost | Included in the GitHub plan, up to a quota | npm Pro, a paid plan (about $7 each month) | None |
| Credential to install | A classic PAT with `read:packages` | An npm access token | Git read access to `toolkit` |
| GitHub Actions of another repository | `GITHUB_TOKEN`, after you give that repository access to the package | An npm token in a secret | A deploy key or a PAT in a secret |
| Versions | Semver ranges | Semver ranges | A tag or a commit, no ranges |
| Work in `toolkit` | A publish step for each release | A publish step for each release | A tag for each release |
| Work in the consumer | A registry line in `.npmrc`, a token in `~/.npmrc` | A token in `~/.npmrc` | An `allowBuilds` entry |

GitHub Packages gives the free quota of 500 MB of storage on GitHub Free, and 2 GB on GitHub Pro. See [GitHub Packages billing](https://docs.github.com/en/billing/concepts/product-billing/github-packages). Confirm the npm price on [npmjs.com/products](https://www.npmjs.com/products).

### GitHub Packages

Add this line to the `.npmrc` of the consumer:

```ini
@lucasbozzo:registry=https://npm.pkg.github.com
```

Add the token to your user file, `~/.npmrc`. pnpm does not expand a variable such as `${TOKEN}` in the `.npmrc` of a project.

```ini
//npm.pkg.github.com/:_authToken=<your token>
```

```bash
pnpm add -D @lucasbozzo/vite-plugin-portless
```

In GitHub Actions, give the job `packages: read` and pass the token as an environment variable:

```yaml
env:
  'pnpm_config_//npm.pkg.github.com/:_authToken': ${{ secrets.GITHUB_TOKEN }}
```

### Private npm account

Add the token to your user file, `~/.npmrc`:

```ini
//registry.npmjs.org/:_authToken=<your token>
```

```bash
pnpm add -D @lucasbozzo/vite-plugin-portless
```

### Git dependency

pnpm builds the package during the installation. Permit that build in the `pnpm-workspace.yaml` of the consumer:

```yaml
allowBuilds:
  '@lucasbozzo/vite-plugin-portless@git+https://github.com/lucasbozzo/toolkit.git': true
```

```bash
pnpm add -D "git+https://github.com/lucasbozzo/toolkit.git#path:/packages/vite-plugin-portless"
```

To pin a release, put the tag or the commit before the path: `#<tag>&path:/packages/vite-plugin-portless`.

A test with a local clone confirmed these steps, but not with the GitHub URL. If pnpm rejects the entry, copy the key from its error message.
