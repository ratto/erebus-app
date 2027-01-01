/**
 * @file Navigation inside the landing page.
 * Feature: Landing Page (US-002).
 * Use cases: UC1, go to a section from the header or the hero; UC2, open a URL with a section hash.
 * Precondition: the app is being served.
 */
import { landingPage, type SectionId } from '../support/pages/LandingPage'

const SECTIONS: readonly SectionId[] = ['service', 'campaigns', 'roadmap', 'api']

describe('Landing page navigation', () => {
  /** UC1, happy path. */
  it('scrolls to the section of each header link', () => {
    landingPage.visit()

    for (const section of SECTIONS) {
      landingPage.navLink(section).click()
      cy.location('hash').should('eq', `#${section}`)
      landingPage.shouldBeScrolledTo(section)
    }
  })

  /** UC1, happy path. */
  it('scrolls to the service and to the roadmap from the hero buttons', () => {
    landingPage.visit()

    landingPage.heroButton('See the service').click()
    landingPage.shouldBeScrolledTo('service')

    landingPage.heroButton('Roadmap').click()
    landingPage.shouldBeScrolledTo('roadmap')
  })

  /** UC2, happy path. */
  for (const section of SECTIONS) {
    it(`opens at the ${section} section when the URL names it`, () => {
      landingPage.visit({ path: `/#${section}` })

      landingPage.shouldBeScrolledTo(section)
    })
  }

  /** UC2, edge case: the hash names no section. */
  it('opens at the top when the URL hash names no section', () => {
    landingPage.visit({ path: '/#nothing-here' })

    landingPage.heroTitle().should('be.visible')
    cy.window().its('scrollY').should('eq', 0)
  })
})
