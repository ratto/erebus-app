import { createBrowserRouter, type DataRouter } from 'react-router'
import { HomePage } from '../components/pages/HomePage/index.tsx'

/** Creates the browser router with the application routes. */
export function createAppRouter(): DataRouter {
  return createBrowserRouter([{ path: '/', Component: HomePage }])
}
