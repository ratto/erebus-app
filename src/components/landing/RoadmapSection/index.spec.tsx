import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { RoadmapSection } from './index.tsx'

describe('RoadmapSection', () => {
  it.each([
    ['en', ['Phase 1', 'In construction'], ['Phase 2', 'Planned'], ['After the MVP', 'Planned']],
    ['pt-BR', ['Fase 1', 'Em construção'], ['Fase 2', 'Planejado'], ['Depois do MVP', 'Planejado']],
  ] as const)('shows the phases and their status in %s', (language, ...phases) => {
    renderWithProviders(<RoadmapSection />, language)

    const items = screen.getAllByRole('listitem')

    phases.forEach(([label, status], index) => {
      expect(within(items[index]).getByRole('heading', { name: label })).toBeInTheDocument()
      expect(within(items[index]).getByText(status)).toBeInTheDocument()
    })
  })
})
