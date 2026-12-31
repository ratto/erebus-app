import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'tests/cypress/{contract,e2e,regression,smoke}/**/*.cy.ts',
    supportFile: 'tests/cypress/support/e2e.ts',
  },
})
