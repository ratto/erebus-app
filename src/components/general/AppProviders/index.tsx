import { QueryClientProvider } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'
import { createI18n } from '../../../i18n/index.ts'
import { createAppQueryClient } from '../../../query/index.ts'
import { createAppStore } from '../../../store/index.ts'
import { defaultTheme, GlobalStyle } from '../../../theme/index.ts'
import { DocumentPreferences } from '../DocumentPreferences/index.tsx'

/** Provides the global state, data cache, theme and translations to its children. */
export function AppProviders({ children }: Readonly<{ children: ReactNode }>) {
  // Lazy state creates each instance once per mounted application.
  const [store] = useState(() => createAppStore())
  const [queryClient] = useState(createAppQueryClient)
  const [i18n] = useState(() => createI18n(store.getState().preferences.language))

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={defaultTheme}>
          <GlobalStyle />
          <I18nextProvider i18n={i18n}>
            <DocumentPreferences />
            {children}
          </I18nextProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  )
}
