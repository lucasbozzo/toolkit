# toolkit

Shareable code for use in multiple projects.

## Packages

- [`@lucasbozzo/vite-plugin-portless`](packages/vite-plugin-portless/README.md): prints the portless URL when the Vite dev server starts.
- [`@lucasbozzo/oxlint-config`](packages/oxlint-config/README.md): split lint presets for base, JSDoc, React and TanStack.
- [`@lucasbozzo/oxfmt-config`](packages/oxfmt-config/README.md): split format presets for base and TanStack.

## Work in this repository

Install the dependencies:

```bash
pnpm install
```

Run the typecheck, the build and the tests:

```bash
pnpm check
```

## Change the code

`main` accepts changes only through a pull request. The [CI workflow](.github/workflows/ci.yml) runs `pnpm check` on each pull request, and the merge waits until it passes.

GitHub does not start CI by itself on the release pull request. Select "Approve workflows to run" in that pull request.

## Release a package

[release-please](https://github.com/googleapis/release-please) sets each version and writes each `CHANGELOG.md` from the commit messages.

1. Merge your pull requests into `main`.
2. release-please opens a pull request with the next version and the changelog, or updates it.
3. When you want to release, merge that pull request.

The [release workflow](.github/workflows/release.yml) then creates the tag and the GitHub release, runs `pnpm check`, and publishes the package to GitHub Packages.

| Commit that changes a package | Before version 1.0.0 | From version 1.0.0 |
|---|---|---|
| `fix:`, `perf:` or `revert:` | Patch | Patch |
| `feat:` | Minor | Minor |
| `feat!:` or a `BREAKING CHANGE:` footer | Minor | Major |

A commit such as `docs:` or `chore:` does not open a release pull request.

To add a package, add its directory to `release-please-config.json` and `.release-please-manifest.json`.

One repository setting is necessary. In "Settings > Actions > General", select "Allow GitHub Actions to create and approve pull requests".
