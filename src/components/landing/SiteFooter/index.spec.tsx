import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { SiteFooter } from './index.tsx'

describe('SiteFooter', () => {
  it.each([
    ['en', /open content © 1998 Daemon Editora.*Marcelo Del Debbio, Norson Botrel et al\..*Daemon License/],
    ['pt-BR', /conteúdo aberto © 1998 Daemon Editora.*Marcelo Del Debbio, Norson Botrel et al\..*Licença Daemon/],
  ] as const)('credits the open content in %s', (language, credits) => {
    renderWithProviders(<SiteFooter />, language)

    expect(screen.getByRole('contentinfo')).toHaveAttribute('data-cy', 'site-footer')
    expect(screen.getByText(credits)).toBeInTheDocument()
  })

  it('links to the wiki and the repositories without sending a referrer', () => {
    renderWithProviders(<SiteFooter />)

    const links = screen.getAllByRole('link')

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      'https://wiki.daemon.com.br',
      'https://github.com/ratto/erebus-project',
      'https://github.com/ratto/erebus-app',
      'https://github.com/ratto/erebus-api',
      'https://github.com/ratto/erebus-engine',
    ])
    expect(links.every((link) => link.getAttribute('rel') === 'noreferrer')).toBe(true)
  })
})
