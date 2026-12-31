import { renderHook } from '@testing-library/react'
import type { ReactNode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { describe, expect, it } from 'vitest'
import { createI18n } from '../../i18n/index.ts'
import { useHello } from './index.ts'

describe('useHello', () => {
  it('returns the translated greeting', () => {
    const i18n = createI18n()
    const wrapper = ({ children }: { children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    )

    const { result } = renderHook(() => useHello(), { wrapper })

    expect(result.current).toEqual({ message: 'Hello, Erebus' })
  })
})
