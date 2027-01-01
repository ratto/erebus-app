import { createBrowserRouter, type DataRouter } from 'react-router'
import { LandingPage } from '../components/pages/LandingPage/index.tsx'

/** Creates the browser router with the application routes. */
export function createAppRouter(): DataRouter {
  return createBrowserRouter([{ path: '/', Component: LandingPage }])
}
