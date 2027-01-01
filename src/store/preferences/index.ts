import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { DEFAULT_PREFERENCES, type Language, type Preferences, type ThemeMode } from '../../domain/preferences/index.ts'

/** Redux slice for the user preferences. */
export const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: DEFAULT_PREFERENCES as Preferences,
  reducers: {
    languageChanged: (state, action: PayloadAction<Language>) => ({ ...state, language: action.payload }),
    themeChosen: (state, action: PayloadAction<ThemeMode>) => ({ ...state, themeChoice: action.payload }),
  },
})

export const { languageChanged, themeChosen } = preferencesSlice.actions
