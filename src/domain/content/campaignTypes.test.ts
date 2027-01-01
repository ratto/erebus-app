import { describe, expect, it } from 'vitest'
import { CAMPAIGN_TYPES } from './campaignTypes.ts'

describe('CAMPAIGN_TYPES', () => {
  it('matches the budgets of the rules catalog', () => {
    const rows = CAMPAIGN_TYPES.map((campaign) => [
      campaign.id,
      campaign.attributePoints,
      ...campaign.attributeRange,
      campaign.enhancementPoints,
      campaign.maxSkillPoints,
      campaign.minEnemies,
    ])

    expect(rows).toEqual([
      ['realistic-terror', 101, 5, 18, 5, 500, 1],
      ['adventure-fantasy', 111, 5, 20, 6, 500, 1],
      ['medieval-horror', 101, 5, 18, 5, 500, 1],
      ['espionage-heroic', 111, 5, 20, 6, 500, 2],
      ['immortals-heroes', 131, 12, 30, null, null, 2],
    ])
  })

  it('gives no example to Espionage / Heroic and an age rule to Immortals / Heroes', () => {
    expect(CAMPAIGN_TYPES[3].examples).toEqual([])
    expect(CAMPAIGN_TYPES[4].yearsPerEnhancementPoint).toBe(20)
  })
})
