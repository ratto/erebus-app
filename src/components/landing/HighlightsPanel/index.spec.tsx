import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { HighlightsPanel } from './index.tsx'

describe('HighlightsPanel', () => {
  it.each([
    ['en', 'Planned catalog categories', 'Response target', 'Coverage goal'],
    ['pt-BR', 'Categorias planejadas no catálogo', 'Meta de resposta', 'Meta de cobertura'],
  ] as const)('presents the facts as plans and targets in %s', (language, ...labels) => {
    renderWithProviders(<HighlightsPanel />, language)

    for (const label of labels) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('< 150 ms')).toBeInTheDocument()
    expect(screen.getByText('100%')).toBeInTheDocument()
  })
})
