import { render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { ThemeProvider } from 'styled-components'
import { describe, expect, it, vi } from 'vitest'
import { useRouteErrorKind, type RouteErrorKind } from '../../../hooks/routeError/index.ts'
import { createI18n } from '../../../i18n/index.ts'
import { defaultTheme } from '../../../theme/index.ts'
import { ErrorPage } from './index.tsx'

vi.mock('../../../hooks/routeError/index.ts', () => ({ useRouteErrorKind: vi.fn() }))

function renderErrorPage(kind: RouteErrorKind) {
  vi.mocked(useRouteErrorKind).mockReturnValue({ kind })

  render(
    <ThemeProvider theme={defaultTheme}>
      <I18nextProvider i18n={createI18n()}>
        <ErrorPage />
      </I18nextProvider>
    </ThemeProvider>,
  )
}

describe('ErrorPage', () => {
  it.each([
    ['notFound', 'Page not found', 'The address you opened does not exist in Erebus.'],
    ['unexpected', 'Something went wrong', 'This page could not be displayed.'],
  ] as const)('shows the texts of the %s error', (kind, title, message) => {
    renderErrorPage(kind)

    expect(screen.getByRole('heading', { level: 1, name: title })).toBeInTheDocument()
    expect(screen.getByText(message)).toBeInTheDocument()
  })

  it('links back to the home page', () => {
    renderErrorPage('notFound')

    expect(screen.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute('href', '/')
  })
})
