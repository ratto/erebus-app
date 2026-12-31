import { QueryClient } from '@tanstack/react-query'

/** Creates the TanStack Query client that caches the compendium data. */
export function createAppQueryClient(): QueryClient {
  return new QueryClient()
}
