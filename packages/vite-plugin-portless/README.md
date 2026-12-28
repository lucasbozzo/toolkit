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

The package is in GitHub Packages, which needs a token also to install.

1. Create a [classic personal access token](https://github.com/settings/tokens) with the `read:packages` scope.
2. Add it to your user file, `~/.npmrc`. pnpm does not expand a variable such as `${TOKEN}` in the `.npmrc` of a project.

```ini
//npm.pkg.github.com/:_authToken=<your token>
```

3. Add this line to the `.npmrc` of the consumer:

```ini
@lucasbozzo:registry=https://npm.pkg.github.com
```

4. Install the package:

```bash
pnpm add -D @lucasbozzo/vite-plugin-portless
```

### GitHub Actions

1. Open the settings of the package on GitHub. Under "Manage Actions access", add the repository of the consumer with the "Read" role.
2. Give the job the `packages: read` permission.
3. Pass the token to each step that installs the dependencies:

```yaml
env:
  'pnpm_config_//npm.pkg.github.com/:_authToken': ${{ secrets.GITHUB_TOKEN }}
```
