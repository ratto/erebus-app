import { defineConfig } from 'cypress'

export default defineConfig({
  // Git-ignored folders for the output of a run.
  screenshotsFolder: 'tests/cypress/screenshots',
  videosFolder: 'tests/cypress/videos',
  downloadsFolder: 'tests/cypress/downloads',
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'tests/cypress/{contract,e2e,regression,smoke}/**/*.cy.ts',
    supportFile: 'tests/cypress/support/e2e.ts',
  },
})
