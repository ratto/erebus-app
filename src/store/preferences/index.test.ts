import { describe, expect, it } from 'vitest'
import { createMemoryStorage } from '../../test/memoryStorage.ts'
import { createAppStore } from '../index.ts'
import { languageChanged, preferencesSlice, themeChosen } from './index.ts'

describe('preferencesSlice', () => {
  it('starts in English, following the system theme', () => {
    const state = preferencesSlice.reducer(undefined, { type: 'unknown' })

    expect(state).toEqual({ language: 'en', themeChoice: null })
  })

  it('changes the language and the theme', () => {
    const store = createAppStore(createMemoryStorage())

    store.dispatch(languageChanged('pt-BR'))
    store.dispatch(themeChosen('dark'))

    expect(store.getState().preferences).toEqual({ language: 'pt-BR', themeChoice: 'dark' })
  })

  it('persists the choices for the next store', () => {
    const storage = createMemoryStorage()

    createAppStore(storage).dispatch(themeChosen('light'))

    expect(createAppStore(storage).getState().preferences).toEqual({ language: 'en', themeChoice: 'light' })
  })
})
