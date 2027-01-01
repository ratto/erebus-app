import { renderHook } from '@testing-library/react'
import { useRouteError } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { useRouteErrorKind } from './index.ts'

vi.mock('react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react-router')>()),
  useRouteError: vi.fn(),
}))

function routeResponse(status: number) {
  return { status, statusText: '', internal: true, data: '' }
}

describe('useRouteErrorKind', () => {
  it.each([
    ['a 404 route response', routeResponse(404), 'notFound'],
    ['a 500 route response', routeResponse(500), 'unexpected'],
    ['a thrown error', new Error('boom'), 'unexpected'],
  ])('classifies %s', (_description, error, kind) => {
    vi.mocked(useRouteError).mockReturnValue(error)

    const { result } = renderHook(() => useRouteErrorKind())

    expect(result.current.kind).toBe(kind)
  })
})
