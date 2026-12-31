/**
 * Smoke test of the application startup.
 *
 * Feature: Development Environment Setup (card US-001).
 * Use case: a developer starts the app and opens the hello world page.
 * Preconditions: the development server is running (`npm run dev`).
 * The page does not call erebus-api.
 */
import { HomePage } from '../support/pages/HomePage.ts'

describe('Application startup', () => {
  const homePage = new HomePage()

  // Use case: open the hello world page (happy path).
  it('shows the greeting on the home page', () => {
    homePage.visit()

    homePage.title().should('be.visible').and('have.text', 'Hello, Erebus')
  })
})
