import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

// Reuses the Vite config, so the tests run with the React Compiler, except in
// coverage mode (`npm run test:coverage`).
export default defineConfig((env) =>
  mergeConfig(viteConfig(env), {
    test: {
      environment: 'jsdom',
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
      setupFiles: ['src/test/setup.ts'],
      // Report only: no thresholds, so low coverage never fails the command.
      coverage: {
        provider: 'v8',
        // Lists every source file, including those no test imports.
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/*.{test,spec}.{ts,tsx}', 'src/**/*.d.ts', 'src/test/**'],
        reporter: ['text', 'html', 'json-summary'],
      },
    },
  }),
)
