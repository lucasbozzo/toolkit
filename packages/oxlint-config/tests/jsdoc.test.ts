import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'

const preset = new URL('../src/jsdoc.ts', import.meta.url).href
const oxlint = new URL('../bin/oxlint', import.meta.resolve('oxlint')).pathname

test('oxlint applies the JSDoc preset from outside the project of the consumer', (t) => {
  const project = mkdtempSync(join(tmpdir(), 'oxlint-config-'))
  t.after(() => rmSync(project, { recursive: true, force: true }))
  writeFileSync(
    join(project, 'oxlint.config.ts'),
    `import { jsdoc } from '${preset}'\nexport default { extends: [jsdoc()] }\n`,
  )
  writeFileSync(join(project, 'code.ts'), '/** @param {string} name - A name. */\nexport function greet(name: string) {}\n')

  const { stdout, stderr } = spawnSync(process.execPath, [oxlint, 'code.ts'], {
    cwd: project,
    encoding: 'utf8',
  })

  assert.match(stdout, /jsdoc-js\(no-types\)/, stderr)
})
