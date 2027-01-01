import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { SiteHeader } from './index.tsx'

describe('SiteHeader', () => {
  it.each([
    ['en', ['Service', 'Campaigns', 'Roadmap', 'API']],
    ['pt-BR', ['O serviço', 'Campanhas', 'Roteiro', 'API']],
  ] as const)('links to the sections in %s', (language, labels) => {
    renderWithProviders(<SiteHeader />, language)

    const links = screen.getAllByRole('link')

    expect(links.map((link) => link.textContent)).toEqual(labels)
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['#service', '#campaigns', '#roadmap', '#api'])
    expect(links.map((link) => link.getAttribute('data-cy'))).toEqual([
      'nav-service',
      'nav-campaigns',
      'nav-roadmap',
      'nav-api',
    ])
  })

  it('offers the language and theme selectors', () => {
    const { store } = renderWithProviders(<SiteHeader />)

    fireEvent.click(screen.getByRole('button', { name: 'PT-BR' }))
    fireEvent.click(screen.getByRole('button', { name: /Switch to the dark theme|Mudar para o tema escuro/ }))

    expect(store.getState().preferences).toEqual({ language: 'pt-BR', themeChoice: 'dark' })
  })
})
