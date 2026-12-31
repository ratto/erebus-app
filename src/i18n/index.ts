import { createInstance, type i18n } from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'

/** Creates an i18n instance, ready to translate as soon as it is returned. */
export function createI18n(): i18n {
  const instance = createInstance()

  // Resources are bundled, so the synchronous initialization has nothing to await.
  void instance.use(initReactI18next).init({
    resources: { en: { translation: en } },
    lng: 'en',
    fallbackLng: 'en',
    initAsync: false,
    interpolation: { escapeValue: false },
  })

  return instance
}
