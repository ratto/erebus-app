import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { StatusTag } from './index.tsx'

describe('StatusTag', () => {
  it.each([
    ['planned', 'en', 'Planned'],
    ['inConstruction', 'en', 'In construction'],
    ['planned', 'pt-BR', 'Planejado'],
    ['inConstruction', 'pt-BR', 'Em construção'],
  ] as const)('labels %s in %s', (status, language, label) => {
    renderWithProviders(<StatusTag status={status} />, language)

    expect(screen.getByText(label)).toHaveAttribute('data-status', status)
  })
})
