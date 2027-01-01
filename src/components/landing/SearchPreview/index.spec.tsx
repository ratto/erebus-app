import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { SearchPreview } from './index.tsx'

const rows = () =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .map((row) => [...row.children].map((cell) => cell.textContent))

describe('SearchPreview', () => {
  it('shows the catalog values in English, labelled as a planned preview', () => {
    renderWithProviders(<SearchPreview />)

    expect(screen.getByRole('heading', { name: /static preview/ })).toBeInTheDocument()
    expect(screen.getByText('Planned')).toBeInTheDocument()
    expect(rows()).toEqual([
      ['Weapon', 'Damage', 'Initiative', 'Range'],
      ['Long Sword', '1d10', '-5', '—'],
      ['Rapier', '1d6+2', '-3', '—'],
      ['Military Axe', '1d6+2', '-7', '—'],
      ['Hunting Spear', '1d6', '-6', '15 m / 30 m'],
    ])
  })

  it('uses the Portuguese names', () => {
    renderWithProviders(<SearchPreview />, 'pt-BR')

    expect(rows().map((row) => row[0])).toEqual(['Arma', 'Espada Longa', 'Florete', 'Machado Militar', 'Lança de Caça'])
  })

  it('has no interactive control', () => {
    renderWithProviders(<SearchPreview />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(screen.getByText('Search weapon by name…').closest('[aria-hidden="true"]')).not.toBeNull()
  })
})
