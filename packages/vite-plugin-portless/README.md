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

There are two sources:

| Source | Token | Versions |
|---|---|---|
| Git | None | One tag, such as `0.1.0` |
| GitHub Packages | Necessary | Semver ranges, such as `^0.1.0` |

### From git, without a token

pnpm builds the package during the installation. Permit that build in the `pnpm-workspace.yaml` of the consumer:

```yaml
allowBuilds:
  '@lucasbozzo/vite-plugin-portless@git+https://github.com/lucasbozzo/toolkit.git': true
```

Install the version that you want:

```bash
pnpm add -D "git+https://github.com/lucasbozzo/toolkit.git#vite-plugin-portless@0.1.0&path:/packages/vite-plugin-portless"
```

To upgrade, run the command again with the new tag.

### From GitHub Packages

The package in GitHub Packages is private. GitHub also asks for a token for each public npm package. On your computer, choose one of the two token methods.

Both methods need this line in the `.npmrc` of the consumer:

```ini
@lucasbozzo:registry=https://npm.pkg.github.com
```

Then install the package:

```bash
pnpm add -D @lucasbozzo/vite-plugin-portless
```

#### Token from the GitHub CLI

pnpm reads the token of your `gh` login when it needs one, so you do not keep a token in a file.

GitHub documents only the classic token for this registry. This method worked with pnpm 12.30.1, but it can stop without notice.

1. Add the scope to your login:

```bash
gh auth refresh -h github.com -s read:packages
```

2. Create the script `~/.config/pnpm/github-packages-token.sh`. Replace `/opt/homebrew/bin/gh` with the output of `command -v gh`.

```sh
#!/bin/sh
exec /opt/homebrew/bin/gh auth token --hostname github.com
```

3. Make the script executable:

```bash
chmod 700 ~/.config/pnpm/github-packages-token.sh
```

4. Add this line to the `auth.ini` file of pnpm, with the full path of the script. On macOS, the file is `~/Library/Preferences/pnpm/auth.ini`. Do not use `~/.npmrc`, because npm then prints a warning on each command.

```ini
//npm.pkg.github.com/:tokenHelper=/Users/<you>/.config/pnpm/github-packages-token.sh
```

#### Classic personal access token

1. Create a [classic personal access token](https://github.com/settings/tokens) with the `read:packages` scope.
2. Add it to your user file, `~/.npmrc`. pnpm does not expand a variable such as `${TOKEN}` in the `.npmrc` of a project.

```ini
//npm.pkg.github.com/:_authToken=<your token>
```

#### GitHub Actions

1. Open the settings of the package on GitHub. Under "Manage Actions access", add the repository of the consumer with the "Read" role.
2. Give the job the `packages: read` permission.
3. Pass the token to each step that installs the dependencies:

```yaml
env:
  'pnpm_config_//npm.pkg.github.com/:_authToken': ${{ secrets.GITHUB_TOKEN }}
```
