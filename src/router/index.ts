import { createBrowserRouter, Outlet, type DataRouter, type RouteObject } from 'react-router'
import { ErrorPage } from '../components/pages/ErrorPage/index.tsx'
import { HomePage } from '../components/pages/HomePage/index.tsx'

/**
 * Application routes. Every page is a child of a pathless root route, whose error boundary
 * handles unknown URLs and errors thrown by any page.
 */
export const APP_ROUTES: RouteObject[] = [
  {
    // An unknown URL matches only this route: without a component, React Router warns about it.
    Component: Outlet,
    ErrorBoundary: ErrorPage,
    children: [{ path: '/', Component: HomePage }],
  },
]

/** Creates the browser router with the application routes. */
export function createAppRouter(): DataRouter {
  return createBrowserRouter(APP_ROUTES)
}
