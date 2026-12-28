import type { Plugin } from 'vite'

/**
 * Returns a Vite plugin that adds the portless URL to the list Vite prints when the dev server
 * starts. The URL comes from `PORTLESS_URL`. Without it, as with `PORTLESS=0 pnpm dev`, the plugin
 * changes nothing. A build does not use the plugin.
 */
export function portlessUrl(): Plugin {
  return {
    name: 'portless-url',
    apply: 'serve',
    configureServer(server) {
      const url = process.env.PORTLESS_URL
      if (!url) return

      const printUrls = server.printUrls.bind(server)
      server.printUrls = () => {
        server.config.logger.info(`  ➜  Portless: ${url}`)
        printUrls()
      }
    },
  }
}
