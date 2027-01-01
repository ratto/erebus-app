import { useSyncExternalStore } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { ThemeMode } from '../../domain/preferences/index.ts'
import type { AppDispatch, RootState } from '../../store/index.ts'
import { themeChosen } from '../../store/preferences/index.ts'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function subscribeToSystemTheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

const isSystemDark = () => window.matchMedia(DARK_QUERY).matches

/**
 * ViewModel of the color theme. Until the visitor chooses one, it follows the operating system,
 * including later changes.
 */
export function useThemePreference(): Readonly<{ theme: ThemeMode; toggleTheme(): void }> {
  const themeChoice = useSelector((state: RootState) => state.preferences.themeChoice)
  const systemDark = useSyncExternalStore(subscribeToSystemTheme, isSystemDark)
  const dispatch = useDispatch<AppDispatch>()
  const theme = themeChoice ?? (systemDark ? 'dark' : 'light')

  return {
    theme,
    toggleTheme: () => {
      dispatch(themeChosen(theme === 'dark' ? 'light' : 'dark'))
    },
  }
}
