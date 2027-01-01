/**
 * Regression tests of the application error page when a page fails to render.
 *
 * Feature: error page for unknown routes (card US-003).
 * Use case: a user opens a page that cannot be displayed and goes back to the home page.
 * Preconditions: the application is running with `npm run dev`. The failure is injected by
 * replacing the home page module served by the development server, so these tests do not
 * work against `npm run preview`, which serves a single bundle.
 */
import { ErrorPage } from '../support/pages/ErrorPage.ts'
import { HomePage } from '../support/pages/HomePage.ts'

const HOME_PAGE_MODULE = /\/src\/components\/pages\/HomePage\/index\.tsx/

const FAILING_MODULE = `
export function HomePage() {
  throw new Error('Injected render failure')
}
`

describe('Render error', () => {
  const errorPage = new ErrorPage()
  const homePage = new HomePage()

  beforeEach(() => {
    // Only the first load fails, so that loading the application again recovers.
    cy.intercept(
      { method: 'GET', url: HOME_PAGE_MODULE, times: 1 },
      {
        headers: { 'content-type': 'text/javascript', 'cache-control': 'no-store' },
        body: FAILING_MODULE,
      },
    ).as('failingHomePage')
    // React Router reports the injected error on the console; it does not reach the window.
    errorPage.visit('/')
    cy.wait('@failingHomePage')
  })

  // Use case: open a page that fails to render (happy path of the error handling).
  it('shows the "something went wrong" page without the raw error', () => {
    errorPage.title().should('be.visible').and('have.text', 'Something went wrong')
    errorPage.message().should('have.text', 'This page could not be displayed.')
    errorPage.container().should('have.attr', 'data-kind', 'unexpected')
    cy.get('body')
      .should('not.contain.text', 'Injected render failure')
      .and('not.contain.text', 'Unexpected Application Error')
  })

  // Use case: recover from a failed page (edge case: the failing page is the home page itself).
  it('reloads the application through the home link, even when the home page failed', () => {
    errorPage.title().should('have.text', 'Something went wrong')

    errorPage.goHome()

    homePage.title().should('have.text', 'Hello, Erebus')
    errorPage.container().should('not.exist')
  })
})
