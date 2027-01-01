import { useLayoutEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguagePreference } from '../languagePreference/index.ts'
import { useThemePreference } from '../themePreference/index.ts'

/** Keeps the document in step with the preferences: theme, language, translations and title. */
export function useDocumentPreferences(): void {
  const { theme } = useThemePreference()
  const { language } = useLanguagePreference()
  const { i18n } = useTranslation()

  // Layout effects run before the first paint, so the page never shows without its theme.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useLayoutEffect(() => {
    document.documentElement.lang = language
    // The resources are bundled, so the change applies at once.
    void i18n.changeLanguage(language)
    document.title = i18n.t('meta.title')
  }, [language, i18n])
}
