/**
 * @file Smoke test of erebus-app.
 * Feature: Landing Page (US-002). Use case: a visitor opens the home page.
 * Precondition: the app is being served. erebus-api is not needed.
 */
import { landingPage } from '../support/pages/LandingPage'

describe('Startup', () => {
  /** Happy path: the home page renders the landing page without crashing. */
  it('shows the landing page at the home address', () => {
    landingPage.visit({
      onBeforeLoad: (window) => cy.spy(window.console, 'error').as('consoleError'),
    })

    cy.title().should('eq', 'Project Erebus')
    landingPage.heroTitle().should('be.visible').and('contain.text', 'Analog rules,')
    landingPage.sectionHeadings().should('have.length', 5)
    landingPage.campaignTable().should('exist')
    landingPage.searchPreview().should('exist')
    landingPage.footer().should('exist')
    cy.get('@consoleError').should('not.have.been.called')
  })
})
