import { afterEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_PREFERENCES } from '../../domain/preferences/index.ts'
import { createMemoryStorage } from '../../test/memoryStorage.ts'
import { loadPreferences, savePreferences } from './storage.ts'

function blockedStorage(): Storage {
  const fail = () => {
    throw new Error('blocked')
  }
  return { ...createMemoryStorage(), getItem: fail, setItem: fail }
}

describe('preferences storage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('gives the defaults when nothing is stored', () => {
    expect(loadPreferences(createMemoryStorage())).toEqual(DEFAULT_PREFERENCES)
  })

  it('reads back what it saved', () => {
    const storage = createMemoryStorage()

    savePreferences({ language: 'pt-BR', themeChoice: 'dark' }, storage)

    expect(storage.getItem('erebus.preferences')).toBe('{"language":"pt-BR","themeChoice":"dark"}')
    expect(loadPreferences(storage)).toEqual({ language: 'pt-BR', themeChoice: 'dark' })
  })

  it.each(['not json', '{"language":"es","themeChoice":null}', '42'])('gives the defaults for %s', (value) => {
    const storage = createMemoryStorage()
    storage.setItem('erebus.preferences', value)

    expect(loadPreferences(storage)).toEqual(DEFAULT_PREFERENCES)
  })

  it('does not fail when the storage is unavailable', () => {
    expect(loadPreferences(blockedStorage())).toEqual(DEFAULT_PREFERENCES)
    expect(() => savePreferences(DEFAULT_PREFERENCES, blockedStorage())).not.toThrow()
  })

  it('does not fail when the browser blocks access to localStorage', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new Error('SecurityError')
    })

    expect(loadPreferences()).toEqual(DEFAULT_PREFERENCES)
    expect(() => savePreferences(DEFAULT_PREFERENCES)).not.toThrow()
  })
})
