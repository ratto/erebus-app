import { describe, expect, it } from 'vitest'
import { PLANNED_ROUTES } from './plannedRoutes.ts'

describe('PLANNED_ROUTES', () => {
  it('lists the seven catalog categories, without query parameters', () => {
    expect(PLANNED_ROUTES).toHaveLength(7)
    expect(PLANNED_ROUTES.every((route) => /^\/[a-z-]+$/.test(route))).toBe(true)
  })
})
