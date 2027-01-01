/** Ids of the sections reachable from the header links. */
export type SectionId = 'service' | 'campaigns' | 'roadmap' | 'api'

/** Value of the `prefers-color-scheme` media feature emulated in the browser. */
export type ColorScheme = 'light' | 'dark'

/** Local storage key where the app keeps the visitor preferences. */
export const PREFERENCES_KEY = 'erebus.preferences'

interface VisitOptions {
  /** URL to open, `/` by default. */
  path?: string
  /** Runs on the new window before the app scripts. */
  onBeforeLoad?: (window: Cypress.AUTWindow) => void
}

/**
 * Page object of the landing page (route `/`).
 *
 * Elements are selected by the `data-cy` attributes agreed in the PLAN. Elements without one (hero
 * buttons, sections, table rows and footer links) are reached by role, section id or visible text.
 */
export class LandingPage {
  /**
   * Opens the page.
   *
   * Cypress keeps no local storage between tests, so the first visit of a test is a first visit of
   * the visitor, unless `onBeforeLoad` writes something there.
   *
   * @param options - URL and hook run before the app starts.
   * @returns the visited window.
   */
  visit({ path = '/', onBeforeLoad }: VisitOptions = {}) {
    return cy.visit(path, { onBeforeLoad })
  }

  /** Reloads the page, keeping the local storage. */
  reload() {
    return cy.reload()
  }

  /**
   * Emulates the color scheme of the operating system through the Chrome DevTools Protocol, so the
   * real `matchMedia` of the browser answers and fires change events. Chromium browsers only
   * (Electron included). The emulation outlives the test: call it in every test that depends on it.
   *
   * @param scheme - system color scheme to emulate.
   */
  emulateSystemTheme(scheme: ColorScheme) {
    return cy.then(() =>
      Cypress.automation('remote:debugger:protocol', {
        command: 'Emulation.setEmulatedMedia',
        params: { features: [{ name: 'prefers-color-scheme', value: scheme }] },
      }),
    )
  }

  /**
   * Waits until the web fonts used by the rendered page are loaded. Reading the layout first makes
   * the browser request them, otherwise `document.fonts.ready` can resolve too early.
   */
  waitForFonts() {
    this.footer().should('exist')
    return cy.document().then((document) => {
      document.body.getBoundingClientRect()
      return document.fonts.ready.then(() => undefined)
    })
  }

  /** The `<html>` element, which carries `data-theme` and `lang`. */
  root() {
    return cy.get('html')
  }

  /** Level 1 heading. */
  heroTitle() {
    return cy.get('[data-cy=hero-title]')
  }

  /** Button that shows and toggles the theme. */
  themeSelector() {
    return cy.get('[data-cy=theme-selector]')
  }

  /** @param language - `en` or `pt-br`. */
  languageOption(language: 'en' | 'pt-br') {
    return cy.get(`[data-cy=language-${language}]`)
  }

  /** @param section - section the header link points to. */
  navLink(section: SectionId) {
    return cy.get(`[data-cy=nav-${section}]`)
  }

  /** @param label - visible text of a hero button. */
  heroButton(label: string) {
    return cy.contains('main a', label)
  }

  /** @param section - id of the section. */
  section(section: SectionId) {
    return cy.get(`section#${section}`)
  }

  /** All the level 2 headings, one per section after the hero. */
  sectionHeadings() {
    return cy.get('main h2')
  }

  campaignTable() {
    return cy.get('[data-cy=campaign-table]')
  }

  searchPreview() {
    return cy.get('[data-cy=search-preview]')
  }

  footer() {
    return cy.get('[data-cy=site-footer]')
  }

  /**
   * Yields the text of every cell of the body of a table, row by row.
   *
   * @param table - chain yielding the table, or an element that contains it.
   */
  tableRows(table: Cypress.Chainable<JQuery<HTMLElement>>) {
    return table.find('tbody tr').then((rows) =>
      [...rows].map((row) => [...row.querySelectorAll('th, td')].map((cell) => cell.textContent)),
    )
  }

  /**
   * Asserts that the section is at the top of the viewport, retrying while the page scrolls.
   *
   * @param section - id of the section.
   * @param tolerance - accepted distance in pixels; web fonts loading after the scroll can move it.
   */
  shouldBeScrolledTo(section: SectionId, tolerance = 40) {
    this.section(section).should(($section) => {
      expect($section[0].getBoundingClientRect().top, `top of #${section}`).to.be.closeTo(0, tolerance)
    })
  }

  /** Asserts that the document is not wider than the viewport. */
  shouldNotScrollHorizontally() {
    cy.document().should((document) => {
      const page = document.documentElement
      expect(page.scrollWidth, 'document width').to.be.at.most(page.clientWidth)
    })
  }
}

export const landingPage = new LandingPage()
