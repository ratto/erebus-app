import { screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { ServiceSection } from './index.tsx'

vi.mock('../SearchPreview/index.tsx', () => ({ SearchPreview: () => null }))

describe('ServiceSection', () => {
  it.each([
    ['en', ['Data server', 'In construction'], ['Query interface', 'In construction'], ['Rules engine', 'Planned']],
    [
      'pt-BR',
      ['Servidor de dados', 'Em construção'],
      ['Interface de consulta', 'Em construção'],
      ['Motor de regras', 'Planejado'],
    ],
  ] as const)('marks what each project is waiting for in %s', (language, ...projects) => {
    renderWithProviders(<ServiceSection />, language)

    const cards = screen.getAllByRole('listitem')

    projects.forEach(([title, status], index) => {
      expect(within(cards[index]).getByRole('heading', { name: title })).toBeInTheDocument()
      expect(within(cards[index]).getByText(status)).toBeInTheDocument()
    })
  })

  it('describes the engine as running inside the API process', () => {
    renderWithProviders(<ServiceSection />)

    expect(screen.getByText(/inside the API process, through a native binding/)).toBeInTheDocument()
  })
})
