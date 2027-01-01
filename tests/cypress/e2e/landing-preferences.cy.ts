/**
 * @file Language and theme preferences of the landing page.
 * Feature: Landing Page (US-002).
 * Use cases: UC3, choose the language; UC4, choose the color theme.
 * Precondition: the app is being served, in a Chromium browser (system theme emulation).
 */
import { landingPage, PREFERENCES_KEY } from '../support/pages/LandingPage'

/** Makes every access to the local storage fail, as a browser that blocks it does. */
function blockStorage(window: Cypress.AUTWindow) {
  Object.defineProperty(window, 'localStorage', {
    get: () => {
      throw new window.DOMException('blocked', 'SecurityError')
    },
  })
}

describe('Landing page preferences', () => {
  beforeEach(() => {
    landingPage.emulateSystemTheme('light')
  })

  describe('language', () => {
    /** UC3, edge case: the browser language does not decide the first visit. */
    it('is English on the first visit, even in a Portuguese browser', () => {
      landingPage.visit({
        onBeforeLoad: (window) => {
          Object.defineProperty(window.navigator, 'language', { get: () => 'pt-BR' })
          Object.defineProperty(window.navigator, 'languages', { get: () => ['pt-BR'] })
        },
      })

      landingPage.root().should('have.attr', 'lang', 'en')
      landingPage.languageOption('en').should('have.attr', 'aria-pressed', 'true')
      landingPage.heroTitle().should('contain.text', 'finally searchable.')
    })

    /** UC3, happy path. */
    it('translates the page to Portuguese and remembers it after a reload', () => {
      landingPage.visit()

      landingPage.languageOption('pt-br').click()
      landingPage.reload()

      landingPage.root().should('have.attr', 'lang', 'pt-BR')
      landingPage.languageOption('pt-br').should('have.attr', 'aria-pressed', 'true')
      landingPage.heroTitle().should('contain.text', 'finalmente consultáveis.')
      landingPage.navLink('campaigns').should('have.text', 'Campanhas')
      landingPage.themeSelector().should('have.text', 'Tema · Claro')
      landingPage.campaignTable().should('contain.text', 'Horror Medieval')
      landingPage.searchPreview().should('contain.text', 'Espada Longa')
      landingPage.footer().should('contain.text', 'Usado sob a Licença Daemon.')
    })

    /** UC3, happy path: going back. */
    it('returns to English and remembers it after a reload', () => {
      landingPage.visit()

      landingPage.languageOption('pt-br').click()
      landingPage.languageOption('en').click()
      landingPage.reload()

      landingPage.root().should('have.attr', 'lang', 'en')
      landingPage.heroTitle().should('contain.text', 'finally searchable.')
    })
  })

  describe('theme', () => {
    /** UC4, happy path: first visit on each system theme. */
    for (const scheme of ['light', 'dark'] as const) {
      it(`follows a ${scheme} system on the first visit`, () => {
        landingPage.emulateSystemTheme(scheme)
        landingPage.visit()

        landingPage.root().should('have.attr', 'data-theme', scheme)
        cy.get('body').should(
          'have.css',
          'background-color',
          scheme === 'dark' ? 'rgb(18, 16, 14)' : 'rgb(239, 230, 212)',
        )
      })
    }

    /** UC4, edge case: the system changes while no theme was chosen. */
    it('follows a later change of the system while nothing was chosen', () => {
      landingPage.visit()
      landingPage.root().should('have.attr', 'data-theme', 'light')

      landingPage.emulateSystemTheme('dark')

      landingPage.root().should('have.attr', 'data-theme', 'dark')
    })

    /** UC4, happy path. */
    it('switches the theme and remembers the choice over the system theme', () => {
      landingPage.visit()

      landingPage.themeSelector().click()
      landingPage.root().should('have.attr', 'data-theme', 'dark')
      landingPage.reload()

      landingPage.root().should('have.attr', 'data-theme', 'dark')
      landingPage.themeSelector().should('have.text', 'Theme · Dark')
    })

    /** UC4, edge case: light chosen on a dark system, which then changes. */
    it('keeps a chosen theme when the system changes', () => {
      landingPage.emulateSystemTheme('dark')
      landingPage.visit()

      landingPage.themeSelector().click()
      landingPage.emulateSystemTheme('light')
      landingPage.emulateSystemTheme('dark')
      landingPage.reload()

      landingPage.root().should('have.attr', 'data-theme', 'light')
    })
  })

  describe('unusable storage', () => {
    /** UC3 and UC4, edge case: corrupted or outdated stored value. */
    for (const stored of ['not json', '{"language":"fr","themeChoice":"sepia"}']) {
      it(`uses the defaults when the stored value is ${stored}`, () => {
        landingPage.visit({
          onBeforeLoad: (window) => window.localStorage.setItem(PREFERENCES_KEY, stored),
        })

        landingPage.root().should('have.attr', 'lang', 'en').and('have.attr', 'data-theme', 'light')
        landingPage.heroTitle().should('be.visible')
      })
    }

    /** UC3 and UC4, edge case: the browser blocks the storage. */
    it('still changes language and theme when the browser blocks storage', () => {
      // The Vite DevTools script, injected by the dev server only, reads the storage without a guard
      // and rejects. Errors thrown by the app while rendering or handling events still fail the test.
      cy.on('uncaught:exception', (error, _runnable, promise) =>
        promise && error.message.includes('blocked') ? false : undefined,
      )
      landingPage.visit({ onBeforeLoad: blockStorage })

      landingPage.languageOption('pt-br').click()
      landingPage.themeSelector().click()

      landingPage.root().should('have.attr', 'lang', 'pt-BR').and('have.attr', 'data-theme', 'dark')
    })
  })
})
