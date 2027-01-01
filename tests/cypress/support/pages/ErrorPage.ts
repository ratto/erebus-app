/**
 * Page object of the application error page, shown for an unknown URL and when a page fails
 * to render. It holds the selectors and user actions; specs hold the assertions.
 */
export class ErrorPage {
  /**
   * Opens an address of the application. The application must be running at the configured
   * `baseUrl`.
   *
   * @param path Path to open, such as `/does-not-exist`.
   * @returns This page object, to chain queries.
   */
  visit(path: string): this {
    cy.visit(path)
    return this
  }

  /**
   * @returns The page container, selected by `data-cy="error-page"`. Its `data-kind`
   * attribute is `notFound` or `unexpected`.
   */
  container(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="error-page"]')
  }

  /** @returns The heading, selected by `data-cy="error-title"`. */
  title(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="error-title"]')
  }

  /** @returns The explanation below the heading, selected by `data-cy="error-message"`. */
  message(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="error-message"]')
  }

  /** @returns The link to the home page, selected by `data-cy="error-home-link"`. */
  homeLink(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="error-home-link"]')
  }

  /** Follows the link to the home page. It loads the whole page again. */
  goHome(): void {
    this.homeLink().click()
  }
}
