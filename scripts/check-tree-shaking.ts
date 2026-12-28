/**
 * Checks the tree shaking of each entry point of each package, as a consumer imports it. It fails
 * if a package does not declare `"sideEffects": false`, or if a bare import leaves code in the
 * bundle. For each export it also prints the code that a consumer gets, for a person to read.
 */
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

import { rolldown, type OutputChunk } from 'rolldown'

interface Manifest {
  name: string
  sideEffects?: unknown
  exports: Record<string, unknown>
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

/** What rolldown writes for a bundle that keeps no code. */
const EMPTY_MODULE = /^export \{\};$/m

/**
 * Bundles `source` as a module of a consumer. It ignores the `sideEffects` flags, so that the flag
 * cannot hide a side effect in the package.
 */
async function bundle(source: string, directory: string, manifest: Manifest): Promise<OutputChunk> {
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
  return output[0]
}

function code(chunk: OutputChunk): string {
  return chunk.code.replace(EMPTY_MODULE, '').trim()
}

/** Returns one message for each tree-shaking failure of the package in `directory`. */
async function checkPackage(directory: string): Promise<string[]> {
  const manifest: Manifest = JSON.parse(await readFile(join(directory, 'package.json'), 'utf8'))
  const failures: string[] = []
  if (manifest.sideEffects !== false) failures.push(`${manifest.name}: set "sideEffects": false`)

  const paths = Object.keys(manifest.exports).filter((path) => path !== './package.json')
  for (const specifier of paths.map((path) => join(manifest.name, path))) {
    const from = `from '${specifier}'`
    const kept = code(await bundle(`import '${specifier}'`, directory, manifest))
    if (kept) failures.push(`${specifier}: a bare import keeps code:\n${kept}`)

    const { exports } = await bundle(`export * ${from}`, directory, manifest)
    for (const name of exports) {
      const used = code(await bundle(`export { ${name} } ${from}`, directory, manifest))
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
  console.log('Tree shaking: every bare import leaves an empty bundle.')
}
