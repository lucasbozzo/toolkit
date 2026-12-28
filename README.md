# toolkit

Shareable code for use in multiple projects.

## Packages

- [`@lucasbozzo/vite-plugin-portless`](packages/vite-plugin-portless/README.md): prints the portless URL when the Vite dev server starts.

## Work in this repository

Install the dependencies:

```bash
pnpm install
```

Run the typecheck, the build and the tests:

```bash
pnpm check
```

## Release a package

1. Set the new `version` in the `package.json` of the package.
2. Commit the change and push it to `main`.
3. Push a tag with the form `<directory in packages>@<version>`:

```bash
git tag vite-plugin-portless@0.1.0
```

```bash
git push origin vite-plugin-portless@0.1.0
```

The [release workflow](.github/workflows/release.yml) runs `pnpm check` and publishes the package to GitHub Packages.
