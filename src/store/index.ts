import { configureStore } from '@reduxjs/toolkit'
import { preferencesSlice } from './preferences/index.ts'

/** Creates a new Redux store holding the global UI state. */
export function createAppStore() {
  return configureStore({
    reducer: { preferences: preferencesSlice.reducer },
  })
}

type AppStore = ReturnType<typeof createAppStore>

/** Shape of the whole Redux state. */
export type RootState = ReturnType<AppStore['getState']>

/** Dispatch function of the application store. */
export type AppDispatch = AppStore['dispatch']
