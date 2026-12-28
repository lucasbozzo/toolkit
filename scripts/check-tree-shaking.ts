/**
 * Bundles each export of each package the way a consumer imports it, then prints the output.
 * It fails if a package does not declare `"sideEffects": false`, or if an import that nothing
 * uses leaves code in the bundle.
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { rolldown } from 'rolldown'

/** What rolldown writes for a bundle that keeps no code. */
const EMPTY_MODULE = /^export \{\};$/m

interface Manifest {
  name: string
  sideEffects?: unknown
  exports: Record<string, string | { default: string }>
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

interface EntryPoint {
  specifier: string
  file: string
}

/**
 * Returns the code that a consumer's bundle keeps for `source`. It ignores the `sideEffects`
 * flags, so that the flag cannot hide a side effect in the package.
 */
async function bundle(source: string, directory: string, manifest: Manifest): Promise<string> {
  const input = join(directory, 'consumer.js')
  const installed = Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies })
  const build = await rolldown({
    input,
    platform: 'node',
    external: (id) => installed.some((name) => id === name || id.startsWith(`${name}/`)),
    treeshake: { moduleSideEffects: (_id, external) => !external },
    plugins: [
      {
        name: 'consumer',
        resolveId: (id) => (id === input ? input : null),
        load: (id) => (id === input ? source : null),
      },
    ],
  })
  const { output } = await build.generate({ format: 'es' })
  await build.close()
  return output[0].code.replace(EMPTY_MODULE, '').trim()
}

function entryPoints(directory: string, manifest: Manifest): EntryPoint[] {
  return Object.entries(manifest.exports)
    .filter(([path]) => path !== './package.json')
    .map(([path, target]) => ({
      specifier: join(manifest.name, path),
      file: join(directory, typeof target === 'string' ? target : target.default),
    }))
}

/** Returns one message for each tree-shaking failure of the package in `directory`. */
async function checkPackage(directory: string): Promise<string[]> {
  const manifest: Manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'))
  const failures: string[] = []
  if (manifest.sideEffects !== false) failures.push(`${manifest.name}: set "sideEffects": false`)

  for (const { specifier, file } of entryPoints(directory, manifest)) {
    for (const name of Object.keys(await import(pathToFileURL(file).href))) {
      const from = `from '${specifier}'`
      const unused = await bundle(`import { ${name} } ${from}`, directory, manifest)
      if (unused) failures.push(`${specifier} ${name}: an unused import keeps code:\n${unused}`)

      const used = await bundle(`export { ${name} } ${from}`, directory, manifest)
      console.log(`--- import { ${name} } ${from} ---\n${used}\n`)
    }
  }
  return failures
}

const packages = resolve(import.meta.dirname, '../packages')
const results = await Promise.all(
  (await readdir(packages)).map((name) => checkPackage(join(packages, name))),
)
const failures = results.flat()

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log('Tree shaking: every unused import leaves an empty bundle.')
}
