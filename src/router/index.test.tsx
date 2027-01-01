import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AppProviders } from '../components/general/AppProviders/index.tsx'
import { APP_ROUTES } from './index.ts'

function renderRoutes(url: string, routes: RouteObject[] = APP_ROUTES) {
  render(
    <AppProviders>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [url] })} />
    </AppProviders>,
  )
}

function FailingPage(): never {
  throw new Error('Render failure')
}

describe('APP_ROUTES', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it.each(['/does-not-exist', '/a/b'])('shows the not found page for %s', (url) => {
    const warn = vi.spyOn(console, 'warn')

    renderRoutes(url)

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(warn).not.toHaveBeenCalled()
  })

  it('shows the home page, not the error page, at /', () => {
    renderRoutes('/')

    expect(screen.getByRole('heading', { name: 'Hello, Erebus' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Page not found' })).not.toBeInTheDocument()
  })

  it('shows the unexpected error page when a page fails to render', () => {
    // React reports the caught error on the console.
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const [root] = APP_ROUTES

    renderRoutes('/', [
      {
        Component: root.Component,
        ErrorBoundary: root.ErrorBoundary,
        children: [{ path: '/', Component: FailingPage }],
      },
    ])

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeInTheDocument()
    expect(screen.queryByText('Render failure')).not.toBeInTheDocument()
  })
})
