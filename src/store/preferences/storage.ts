import { DEFAULT_PREFERENCES, preferencesSchema, type Preferences } from '../../domain/preferences/index.ts'

const STORAGE_KEY = 'erebus.preferences'

// Reading the property itself throws when the browser blocks storage.
function browserStorage(): Storage | undefined {
  try {
    return window.localStorage
  } catch {
    return undefined
  }
}

/** Reads the stored preferences. Missing, invalid or unavailable storage gives the defaults. */
export function loadPreferences(storage: Storage | undefined = browserStorage()): Preferences {
  try {
    const stored = preferencesSchema.safeParse(JSON.parse(storage?.getItem(STORAGE_KEY) ?? 'null'))
    return stored.success ? stored.data : DEFAULT_PREFERENCES
  } catch {
    return DEFAULT_PREFERENCES
  }
}

/** Stores the preferences. A storage that is full or unavailable is ignored. */
export function savePreferences(preferences: Preferences, storage: Storage | undefined = browserStorage()): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(preferences))
  } catch {
    // The choice still applies to this visit.
  }
}
