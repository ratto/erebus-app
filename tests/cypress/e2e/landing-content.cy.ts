/**
 * @file What the visitor reads on the landing page and where it leads.
 * Feature: Landing Page (US-002).
 * Use cases: UC5, consult the rules data shown; UC6, reach the sources of the project and its
 * credits; UC7, read the page without sharing data with third parties.
 * Precondition: the app is being served. Expected game values come from the rules catalog
 * (`characters/campaign-types` and `equipment/melee-weapons`).
 */
import { landingPage } from '../support/pages/LandingPage'

describe('Landing page content', () => {
  /** UC5, happy path. Missing values show as a dash (edge values of the catalog). */
  it('shows the catalog budget of each campaign type', () => {
    landingPage.visit()

    landingPage.tableRows(landingPage.campaignTable()).should('deep.equal', [
      ['Realistic / Terror', '101 (5–18)', '5', '≤ 500', 'at least 1', 'TREVAS, INVASÃO, INIMIGO NATURAL'],
      ['Adventure / Fantasy', '111 (5–20)', '6', '≤ 500', 'at least 1', 'TORMENTA, ARCÁDIA, TEMPLÁRIOS'],
      ['Medieval Horror', '101 (5–18)', '5', '≤ 500', 'at least 1', 'ARKANUN, INQUISIÇÃO'],
      ['Espionage / Heroic', '111 (5–20)', '6', '≤ 500', 'at least 2', '—'],
      ['Immortals / Heroes', '131 (12–30)', '1 / 20 years', '—', 'at least 2', 'ANJOS, DEMÔNIOS, VAMPIROS, SPIRITUM'],
    ])
  })

  /** UC5, happy path. */
  it('previews a search with the catalog values of four weapons', () => {
    landingPage.visit()

    landingPage.tableRows(landingPage.searchPreview()).should('deep.equal', [
      ['Long Sword', '1d10', '-5', '—'],
      ['Rapier', '1d6+2', '-3', '—'],
      ['Military Axe', '1d6+2', '-7', '—'],
      ['Hunting Spear', '1d6', '-6', '15 m / 30 m'],
    ])
  })

  /** UC5, edge case: the preview must not look like a working search. */
  it('offers no search control in the preview and marks it as planned', () => {
    landingPage.visit()

    landingPage.searchPreview().contains('Planned')
    landingPage.searchPreview().find('input, button, select, a').should('not.exist')
  })

  /** UC6, happy path. The addresses are checked, not followed: they are external services. */
  it('credits the rulebook and links to the wiki and the repositories', () => {
    landingPage.visit()

    landingPage
      .footer()
      .should('contain.text', '© 1998 Daemon Editora')
      .and('contain.text', 'Marcelo Del Debbio, Norson Botrel et al.')
      .and('contain.text', 'Used under the Daemon License.')
    landingPage
      .footer()
      .find('a')
      .then((links) => [...links].map((link) => [link.getAttribute('href'), link.getAttribute('rel')]))
      .should(
        'deep.equal',
        [
          'https://wiki.daemon.com.br',
          'https://github.com/ratto/erebus-project',
          'https://github.com/ratto/erebus-app',
          'https://github.com/ratto/erebus-api',
          'https://github.com/ratto/erebus-engine',
        ].map((url) => [url, 'noreferrer']),
      )
  })

  /** UC7, happy path: no Google Fonts, no other third party and no API call. */
  it('loads everything from its own origin and calls no API', () => {
    landingPage.visit()
    landingPage.waitForFonts()

    cy.window().should((window) => {
      const urls = window.performance.getEntriesByType('resource').map((entry) => new URL(entry.name))

      expect(urls.some((url) => url.pathname.endsWith('.woff2')), 'loads its typefaces').to.equal(true)
      expect(urls.filter((url) => url.origin !== window.location.origin).map(String)).to.deep.equal([])
      expect(urls.filter((url) => url.pathname.startsWith('/api')).map(String)).to.deep.equal([])
    })
  })
})
