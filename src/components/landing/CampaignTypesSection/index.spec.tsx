import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { CampaignTypesSection } from './index.tsx'

const rows = () =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((row) => [...row.children].map((cell) => cell.textContent))

describe('CampaignTypesSection', () => {
  it('shows the budgets of every campaign type in English', () => {
    renderWithProviders(<CampaignTypesSection />)

    expect(screen.getByRole('table')).toHaveAttribute('data-cy', 'campaign-table')
    expect(rows()).toEqual([
      ['Realistic / Terror', '101 (5–18)', '5', '≤ 500', 'at least 1', 'TREVAS, INVASÃO, INIMIGO NATURAL'],
      ['Adventure / Fantasy', '111 (5–20)', '6', '≤ 500', 'at least 1', 'TORMENTA, ARCÁDIA, TEMPLÁRIOS'],
      ['Medieval Horror', '101 (5–18)', '5', '≤ 500', 'at least 1', 'ARKANUN, INQUISIÇÃO'],
      ['Espionage / Heroic', '111 (5–20)', '6', '≤ 500', 'at least 2', '—'],
      ['Immortals / Heroes', '131 (12–30)', '1 / 20 years', '—', 'at least 2', 'ANJOS, DEMÔNIOS, VAMPIROS, SPIRITUM'],
    ])
  })

  it('translates the names and rules, keeping the book titles', () => {
    renderWithProviders(<CampaignTypesSection />, 'pt-BR')

    expect(rows()[4]).toEqual([
      'Imortais/Heróis',
      '131 (12–30)',
      '1 / 20 anos',
      '—',
      'ao menos 2',
      'ANJOS, DEMÔNIOS, VAMPIROS, SPIRITUM',
    ])
    expect(screen.getByText(/Outros ambientes/)).toBeInTheDocument()
  })
})
