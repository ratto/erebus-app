import { createSlice } from '@reduxjs/toolkit'

/** User interface preferences held in the global state. */
export interface PreferencesState {
  readonly language: 'en'
}

const initialState: PreferencesState = { language: 'en' }

/** Redux slice for the user preferences. It is not persisted yet. */
export const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {},
})
