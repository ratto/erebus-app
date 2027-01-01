import { z } from 'zod'

/** Languages of the interface. */
export const LANGUAGES = ['en', 'pt-BR'] as const

/** Color themes of the interface. */
export const THEME_MODES = ['light', 'dark'] as const

export type Language = (typeof LANGUAGES)[number]
export type ThemeMode = (typeof THEME_MODES)[number]

/** Validates the preferences read from storage. */
export const preferencesSchema = z.object({
  language: z.enum(LANGUAGES),
  themeChoice: z.enum(THEME_MODES).nullable(),
})

/** User interface preferences. A `null` theme choice follows the operating system. */
export type Preferences = Readonly<z.infer<typeof preferencesSchema>>

/** Preferences of a first visit. */
export const DEFAULT_PREFERENCES: Preferences = { language: 'en', themeChoice: null }
