import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useHashScroll } from '../../../hooks/hashScroll/index.ts'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { LandingPage } from './index.tsx'

vi.mock('../../../hooks/hashScroll/index.ts', () => ({ useHashScroll: vi.fn() }))

// Source levels, traceability, governing skill, taxonomy, period filter, dates and the wrong target.
const REMOVED_PROMISES =
  /\bN[1-4]\b|source level|nível de fonte|traceab|rastre|governing skill|perícia que governa|taxonom|provenance|proveniência|period|época:|< ?200|\bweeks?\b|semanas|november|novembro|\b2026\b/i

describe('LandingPage', () => {
  it('has the landmarks, one level 1 heading and the linked sections', () => {
    const { container } = renderWithProviders(<LandingPage />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    for (const id of ['service', 'campaigns', 'roadmap', 'api']) {
      expect(container.querySelector(`section#${id} h2`)).not.toBeNull()
    }
    expect(useHashScroll).toHaveBeenCalled()
  })

  it.each(['en', 'pt-BR'] as const)('makes none of the removed promises in %s', (language) => {
    const { container } = renderWithProviders(<LandingPage />, language)

    expect(container.textContent).not.toMatch(REMOVED_PROMISES)
  })
})
