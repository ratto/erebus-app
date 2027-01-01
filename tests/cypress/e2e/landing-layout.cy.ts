/**
 * @file Layout of the landing page across screen widths.
 * Feature: Landing Page (US-002). Use case: UC8, read the page on a phone or on a wide screen.
 * Precondition: the app is being served, in a Chromium browser (system theme emulation).
 */
import { landingPage, PREFERENCES_KEY } from '../support/pages/LandingPage'

describe('Landing page layout', () => {
  /** UC8: 320 and 2560 are the limits (edge cases); the others are common screens (happy path). */
  for (const width of [320, 375, 768, 1280, 2560]) {
    for (const [language, themeChoice] of [
      ['en', 'light'],
      ['pt-BR', 'dark'],
    ]) {
      it(`has no horizontal page scroll at ${width}px in ${language}, ${themeChoice}`, () => {
        cy.viewport(width, 800)
        landingPage.visit({
          onBeforeLoad: (window) =>
            window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify({ language, themeChoice })),
        })
        landingPage.root().should('have.attr', 'data-theme', themeChoice)
        landingPage.waitForFonts()

        landingPage.shouldNotScrollHorizontally()
      })
    }
  }

  /** UC8, edge case: on a phone the wide table scrolls inside its own container. */
  it('lets the campaign table be scrolled to its last column on a phone', () => {
    cy.viewport(320, 700)
    landingPage.visit()

    landingPage.campaignTable().parent().scrollTo('right')

    landingPage.campaignTable().contains('ANJOS').should('be.visible')
    landingPage.shouldNotScrollHorizontally()
  })
})
