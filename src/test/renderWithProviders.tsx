import { render } from '@testing-library/react'
import type { ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import type { Language } from '../domain/preferences/index.ts'
import { createI18n } from '../i18n/index.ts'
import { createAppStore } from '../store/index.ts'
import { languageChanged } from '../store/preferences/index.ts'
import { defaultTheme } from '../theme/index.ts'
import { createMemoryStorage } from './memoryStorage.ts'

/** Renders a component with the store, theme and translations, in the given language. */
export function renderWithProviders(ui: ReactNode, language: Language = 'en') {
  const store = createAppStore(createMemoryStorage())
  store.dispatch(languageChanged(language))

  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={defaultTheme}>
          <I18nextProvider i18n={createI18n(language)}>{ui}</I18nextProvider>
        </ThemeProvider>
      </Provider>,
    ),
  }
}
