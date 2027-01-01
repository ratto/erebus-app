import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { Provider } from 'react-redux'
import { describe, expect, it } from 'vitest'
import { createI18n } from '../../i18n/index.ts'
import { createAppStore } from '../../store/index.ts'
import { languageChanged, themeChosen } from '../../store/preferences/index.ts'
import { createMemoryStorage } from '../../test/memoryStorage.ts'
import { useDocumentPreferences } from './index.ts'

describe('useDocumentPreferences', () => {
  it('applies theme, language and title to the document and to i18next', () => {
    const store = createAppStore(createMemoryStorage())
    const i18n = createI18n('en')
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
      </Provider>
    )

    renderHook(() => useDocumentPreferences(), { wrapper })
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    expect(document.title).toBe('Project Erebus')

    act(() => {
      store.dispatch(themeChosen('dark'))
      store.dispatch(languageChanged('pt-BR'))
    })

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(document.documentElement).toHaveAttribute('lang', 'pt-BR')
    expect(i18n.language).toBe('pt-BR')
  })
})
