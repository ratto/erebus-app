import { isRouteErrorResponse, useRouteError } from 'react-router'

/** Kind of error that brought the application to the error page. */
export type RouteErrorKind = 'notFound' | 'unexpected'

/**
 * ViewModel of the error page: classifies the current route error.
 * A 404 route response is `notFound`; anything else is `unexpected`.
 */
export function useRouteErrorKind(): Readonly<{ kind: RouteErrorKind }> {
  const error = useRouteError()
  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  return { kind: isNotFound ? 'notFound' : 'unexpected' }
}
