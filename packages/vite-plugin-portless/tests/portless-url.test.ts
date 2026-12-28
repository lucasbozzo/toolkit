import assert from 'node:assert/strict'
import { afterEach, test } from 'node:test'
import { stripVTControlCharacters } from 'node:util'

import { createLogger, createServer } from 'vite'

import { portlessUrl } from '../src/index.ts'

const originalUrl = process.env.PORTLESS_URL

afterEach(() => setPortlessUrl(originalUrl))

function setPortlessUrl(url: string | undefined) {
  if (url === undefined) delete process.env.PORTLESS_URL
  else process.env.PORTLESS_URL = url
}

/** Starts a real dev server with the plugin and returns the lines that `printUrls` logs. */
async function printedUrlLines(): Promise<string[]> {
  const lines: string[] = []
  const logger = createLogger('info')
  logger.info = (message) => void lines.push(stripVTControlCharacters(message).trim())

  const server = await createServer({
    configFile: false,
    customLogger: logger,
    plugins: [portlessUrl()],
    server: { host: '127.0.0.1', port: 0 },
  })
  try {
    await server.listen()
    lines.length = 0
    server.printUrls()
    return lines
  } finally {
    await server.close()
  }
}

test('prints the portless URL before the Vite URLs when PORTLESS_URL is set', async () => {
  setPortlessUrl('https://toolkit.localhost')

  const [first, ...rest] = await printedUrlLines()

  assert.equal(first, '➜  Portless: https://toolkit.localhost')
  assert.ok(rest.some((line) => line.includes('Local:')))
})

test('prints only the Vite URLs when PORTLESS_URL is unset', async () => {
  setPortlessUrl(undefined)

  const lines = await printedUrlLines()

  assert.ok(lines.some((line) => line.includes('Local:')))
  assert.ok(!lines.some((line) => line.includes('Portless')))
})
