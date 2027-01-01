import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { ProblemSection } from './index.tsx'

describe('ProblemSection', () => {
  it.each([
    ['en', 'The manual does not answer in the middle of a session.', /no single, versioned source/],
    ['pt-BR', 'O manual não responde no meio da sessão.', /Não existe uma fonte única, versionada/],
  ] as const)('describes the problem in %s', (language, title, paragraph) => {
    renderWithProviders(<ProblemSection />, language)

    expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument()
    expect(screen.getByText(paragraph)).toBeInTheDocument()
  })
})
