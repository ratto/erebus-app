import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { HeroSection } from './index.tsx'

describe('HeroSection', () => {
  it.each([
    ['en', 'Analog rules, finally searchable.', 'In construction', 'See the service', 'Roadmap'],
    ['pt-BR', 'As regras analógicas, finalmente consultáveis.', 'Em construção', 'Ver o serviço', 'Roteiro'],
  ] as const)('presents the project in %s', (language, title, status, service, roadmap) => {
    renderWithProviders(<HeroSection />, language)

    expect(screen.getByRole('heading', { level: 1, name: title })).toHaveAttribute('data-cy', 'hero-title')
    expect(screen.getByText(status)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: service })).toHaveAttribute('href', '#service')
    expect(screen.getByRole('link', { name: roadmap })).toHaveAttribute('href', '#roadmap')
  })
})
