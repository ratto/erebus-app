import { useDispatch, useSelector } from 'react-redux'
import type { Language } from '../../domain/preferences/index.ts'
import type { AppDispatch, RootState } from '../../store/index.ts'
import { languageChanged } from '../../store/preferences/index.ts'

/** ViewModel of the interface language. */
export function useLanguagePreference(): Readonly<{
  language: Language
  selectLanguage(language: Language): void
}> {
  const language = useSelector((state: RootState) => state.preferences.language)
  const dispatch = useDispatch<AppDispatch>()

  return {
    language,
    selectLanguage: (selected) => {
      dispatch(languageChanged(selected))
    },
  }
}
