/**
 * Regression tests of the bug "unknown routes show the default React Router error page".
 *
 * Feature: error page for unknown routes (card US-003).
 * Use case: a user opens an address that does not exist and goes back to the home page.
 * Preconditions: the application is running, with `npm run dev` or `npm run preview`.
 * The pages do not call erebus-api.
 */
import { ErrorPage } from '../support/pages/ErrorPage.ts'
import { HomePage } from '../support/pages/HomePage.ts'

describe('Unknown routes', () => {
  const errorPage = new ErrorPage()
  const homePage = new HomePage()

  // Use case: open an unknown address (happy path, the repro steps of the card).
  it('shows the application not found page instead of the React Router screen', () => {
    errorPage.visit('/does-not-exist')

    errorPage.title().should('be.visible').and('have.text', 'Page not found')
    errorPage.message().should('have.text', 'The address you opened does not exist in Erebus.')
    // Colors of the application theme.
    errorPage
      .container()
      .should('have.attr', 'data-kind', 'notFound')
      .and('have.css', 'background-color', 'rgb(255, 255, 255)')
      .and('have.css', 'color', 'rgb(26, 26, 26)')
    cy.get('body')
      .should('not.contain.text', 'Unexpected Application Error')
      .and('not.contain.text', '404')
  })

  // Use case: open an unknown address (edge cases: nested path, trailing slash, markup,
  // accents, query string and hash).
  const unusualAddresses = [
    '/a/b',
    '/does-not-exist/',
    '/%3Cscript%3Ealert(1)%3C%2Fscript%3E',
    '/p%C3%A1gina?from=%2F#section',
  ]

  unusualAddresses.forEach((path) => {
    it(`shows the not found page, without echoing the address, for ${path}`, () => {
      errorPage.visit(path)

      errorPage.title().should('have.text', 'Page not found')
      errorPage
        .container()
        .should('not.contain.text', 'alert')
        .and('not.contain.text', 'does-not-exist')
    })
  })

  // Use case: go back to the home page from the error page (happy path).
  it('leads back to the home page through its link', () => {
    errorPage.visit('/does-not-exist')

    errorPage.homeLink().should('have.text', 'Back to the home page')
    errorPage.goHome()

    cy.location('pathname').should('eq', '/')
    homePage.title().should('have.text', 'Hello, Erebus')
    errorPage.container().should('not.exist')
  })

  // Use case: return to the unknown address with the browser history (edge case).
  it('shows the not found page again after going back in the browser history', () => {
    errorPage.visit('/does-not-exist').goHome()
    homePage.title().should('be.visible')

    cy.go('back')

    errorPage.title().should('have.text', 'Page not found')
  })
})
