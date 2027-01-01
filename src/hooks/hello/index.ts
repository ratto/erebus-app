import { useTranslation } from 'react-i18next'

/** ViewModel of the hello world page: exposes the translated greeting. */
export function useHello(): Readonly<{ message: string }> {
  const { t } = useTranslation()

  return { message: t('home.title') }
}
