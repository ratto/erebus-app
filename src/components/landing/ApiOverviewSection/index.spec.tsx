import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { ApiOverviewSection } from './index.tsx'

describe('ApiOverviewSection', () => {
  it.each([
    ['en', 'Planned', 'Illustrative routes, subject to change.'],
    ['pt-BR', 'Planejado', 'Rotas ilustrativas, sujeitas a mudança.'],
  ] as const)('marks the routes as planned and subject to change in %s', (language, status, note) => {
    renderWithProviders(<ApiOverviewSection />, language)

    expect(screen.getByText(status)).toBeInTheDocument()
    expect(screen.getByText(note)).toBeInTheDocument()
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'GET /melee-weapons',
      'GET /ranged-weapons',
      'GET /firearms',
      'GET /protections',
      'GET /skills',
      'GET /enhancements',
      'GET /spells',
    ])
  })
})
