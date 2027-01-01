import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useThemePreference } from '../../../hooks/themePreference/index.ts'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { ThemeSelector } from './index.tsx'

vi.mock('../../../hooks/themePreference/index.ts', () => ({ useThemePreference: vi.fn() }))

describe('ThemeSelector', () => {
  it.each([
    ['light', 'en', 'Theme · Light', 'Theme · Light. Switch to the dark theme'],
    ['dark', 'pt-BR', 'Tema · Escuro', 'Tema · Escuro. Mudar para o tema claro'],
  ] as const)('shows the %s theme in %s and toggles it', (theme, language, text, name) => {
    const toggleTheme = vi.fn()
    vi.mocked(useThemePreference).mockReturnValue({ theme, toggleTheme })
    renderWithProviders(<ThemeSelector />, language)

    const button = screen.getByRole('button', { name })
    fireEvent.click(button)

    expect(button).toHaveTextContent(text)
    expect(button).toHaveAttribute('data-cy', 'theme-selector')
    expect(toggleTheme).toHaveBeenCalledOnce()
  })
})
