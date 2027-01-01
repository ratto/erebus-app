import { describe, expect, it } from 'vitest'
import { DEFAULT_PREFERENCES, preferencesSchema } from './index.ts'

describe('preferencesSchema', () => {
  it('accepts the defaults and an explicit choice', () => {
    expect(preferencesSchema.safeParse(DEFAULT_PREFERENCES).success).toBe(true)
    expect(preferencesSchema.safeParse({ language: 'pt-BR', themeChoice: 'dark' }).success).toBe(true)
  })

  it.each([
    { language: 'es', themeChoice: null },
    { language: 'en', themeChoice: 'sepia' },
    { language: 'en' },
    null,
  ])('rejects %j', (value) => {
    expect(preferencesSchema.safeParse(value).success).toBe(false)
  })
})
