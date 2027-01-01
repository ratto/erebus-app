/**
 * Page object of the home page (route `/`), the hello world of the application.
 * It holds the selectors and user actions; specs hold the assertions.
 */
export class HomePage {
  /**
   * Opens the home page. The application must be running at the configured `baseUrl`.
   *
   * @returns This page object, to chain queries.
   */
  visit(): this {
    cy.visit('/')
    return this
  }

  /**
   * @returns The greeting heading, selected by `data-cy="home-title"`.
   */
  title(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('[data-cy="home-title"]')
  }
}
