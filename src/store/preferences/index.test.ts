import { describe, expect, it } from 'vitest'
import { createAppStore } from '../index.ts'
import { preferencesSlice } from './index.ts'

describe('preferencesSlice', () => {
  it('starts with English as the language', () => {
    const state = preferencesSlice.reducer(undefined, { type: 'unknown' })

    expect(state).toEqual({ language: 'en' })
  })

  it('is registered in the application store', () => {
    const store = createAppStore()

    expect(store.getState().preferences).toEqual({ language: 'en' })
  })
})
