import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { installMatchMedia, setSystemDark } from './matchMedia.ts'
import { createMemoryStorage } from './memoryStorage.ts'

installMatchMedia()

// Node has its own localStorage, which differs from the one of a browser: each test gets a clean one.
beforeEach(() => {
  vi.spyOn(window, 'localStorage', 'get').mockReturnValue(createMemoryStorage())
})

// Without Vitest globals, Testing Library does not clean up by itself.
afterEach(() => {
  cleanup()
  setSystemDark(false)
  vi.restoreAllMocks()
})
