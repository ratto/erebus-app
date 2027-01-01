import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { describe, expect, it } from 'vitest'
import { createAppStore } from '../../store/index.ts'
import { setSystemDark } from '../../test/matchMedia.ts'
import { createMemoryStorage } from '../../test/memoryStorage.ts'
import { useThemePreference } from './index.ts'

function renderPreference() {
  const store = createAppStore(createMemoryStorage())
  const wrapper = ({ children }: { children: ReactNode }) => <Provider store={store}>{children}</Provider>

  return { store, ...renderHook(() => useThemePreference(), { wrapper }) }
}

describe('useThemePreference', () => {
  it('follows the system theme on the first visit', () => {
    setSystemDark(true)

    const { result } = renderPreference()

    expect(result.current.theme).toBe('dark')
  })

  it('follows later changes of the system while nothing is chosen', () => {
    const { result } = renderPreference()
    expect(result.current.theme).toBe('light')

    act(() => setSystemDark(true))

    expect(result.current.theme).toBe('dark')
  })

  it('stores the opposite of the effective theme and keeps it', () => {
    setSystemDark(true)
    const { result, store } = renderPreference()

    act(() => result.current.toggleTheme())
    act(() => setSystemDark(false))
    act(() => setSystemDark(true))

    expect(store.getState().preferences.themeChoice).toBe('light')
    expect(result.current.theme).toBe('light')
  })
})
