import { describe, expect, it } from 'vitest'
import { PREVIEW_WEAPONS } from './previewWeapons.ts'

describe('PREVIEW_WEAPONS', () => {
  it('matches the values of the SPEC', () => {
    expect(PREVIEW_WEAPONS).toEqual([
      { id: 'long-sword', damage: '1d10', initiative: -5, range: null },
      { id: 'rapier', damage: '1d6+2', initiative: -3, range: null },
      { id: 'military-axe', damage: '1d6+2', initiative: -7, range: null },
      { id: 'hunting-spear', damage: '1d6', initiative: -6, range: { normal: 15, maximum: 30 } },
    ])
  })
})
