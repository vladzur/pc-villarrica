import { defineConfig, mergeConfig } from 'vitest/config'

import viteConfig from './vite.config.js'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.spec.js'],
      setupFiles: ['./src/test/setup.js'],
      restoreMocks: true,
      unstubGlobals: true,
      server: {
        deps: {
          // Vuetify importa CSS desde sus módulos; se procesa inline en las pruebas.
          inline: ['vuetify']
        }
      }
    }
  })
)
