import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useLanguagePreference } from '../../../hooks/languagePreference/index.ts'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { LanguageSelector } from './index.tsx'

vi.mock('../../../hooks/languagePreference/index.ts', () => ({ useLanguagePreference: vi.fn() }))

describe('LanguageSelector', () => {
  it('marks the current language and selects the other one', () => {
    const selectLanguage = vi.fn()
    vi.mocked(useLanguagePreference).mockReturnValue({ language: 'en', selectLanguage })
    renderWithProviders(<LanguageSelector />)

    const english = screen.getByRole('button', { name: 'EN' })
    const portuguese = screen.getByRole('button', { name: 'PT-BR' })
    fireEvent.click(portuguese)

    expect(english).toHaveAttribute('aria-pressed', 'true')
    expect(english).toHaveAttribute('data-cy', 'language-en')
    expect(portuguese).toHaveAttribute('aria-pressed', 'false')
    expect(portuguese).toHaveAttribute('data-cy', 'language-pt-br')
    expect(selectLanguage).toHaveBeenCalledWith('pt-BR')
  })
})
