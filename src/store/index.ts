import { configureStore } from '@reduxjs/toolkit'
import { preferencesSlice } from './preferences/index.ts'
import { loadPreferences, savePreferences } from './preferences/storage.ts'

/**
 * Creates a new Redux store holding the global UI state. The preferences are read from the storage,
 * the browser `localStorage` by default, and saved back when they change.
 */
export function createAppStore(storage?: Storage) {
  const store = configureStore({
    reducer: { preferences: preferencesSlice.reducer },
    preloadedState: { preferences: loadPreferences(storage) },
  })

  let saved = store.getState().preferences
  store.subscribe(() => {
    const { preferences } = store.getState()
    if (preferences !== saved) {
      saved = preferences
      savePreferences(preferences, storage)
    }
  })

  return store
}

type AppStore = ReturnType<typeof createAppStore>

/** Shape of the whole Redux state. */
export type RootState = ReturnType<AppStore['getState']>

/** Dispatch function of the application store. */
export type AppDispatch = AppStore['dispatch']
