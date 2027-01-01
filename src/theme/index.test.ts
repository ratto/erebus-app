import { describe, expect, it } from 'vitest'
import { defaultTheme } from './index.ts'
import { colorProperty, DARK_TOKENS, LIGHT_TOKENS } from './tokens.ts'

describe('theme', () => {
  it('exposes every color as a CSS variable', () => {
    expect(defaultTheme.colors.inkSecondary).toBe('var(--color-ink-secondary)')
    expect(defaultTheme.colors.accent2).toBe('var(--color-accent-2)')
    expect(colorProperty('bandAccentText')).toBe('--color-band-accent-text')
  })

  it('defines the same tokens in both themes', () => {
    expect(Object.keys(DARK_TOKENS)).toEqual(Object.keys(LIGHT_TOKENS))
  })
})
