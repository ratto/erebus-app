import { act, renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { describe, expect, it } from 'vitest'
import { createAppStore } from '../../store/index.ts'
import { createMemoryStorage } from '../../test/memoryStorage.ts'
import { useLanguagePreference } from './index.ts'

describe('useLanguagePreference', () => {
  it('starts in English and selects another language', () => {
    const store = createAppStore(createMemoryStorage())
    const wrapper = ({ children }: { children: ReactNode }) => <Provider store={store}>{children}</Provider>
    const { result } = renderHook(() => useLanguagePreference(), { wrapper })
    expect(result.current.language).toBe('en')

    act(() => result.current.selectLanguage('pt-BR'))

    expect(result.current.language).toBe('pt-BR')
  })
})
