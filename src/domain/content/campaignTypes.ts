/** Starting budget of a campaign type, as given by the rules catalog (`characters/campaign-types`). */
export interface CampaignType {
  readonly id:
    | 'realistic-terror'
    | 'adventure-fantasy'
    | 'medieval-horror'
    | 'espionage-heroic'
    | 'immortals-heroes'
  readonly attributePoints: number
  readonly attributeRange: readonly [number, number]
  /** `null` when there is no fixed amount. */
  readonly enhancementPoints: number | null
  /** Set instead of a fixed amount: one enhancement point per this many years of life. */
  readonly yearsPerEnhancementPoint?: number
  readonly maxSkillPoints: number | null
  readonly minEnemies: number
  /** Titles of Daemon books and settings, never translated. */
  readonly examples: readonly string[]
}

/** Campaign types with a starting budget, in the order of the manual. */
export const CAMPAIGN_TYPES: readonly CampaignType[] = [
  {
    id: 'realistic-terror',
    attributePoints: 101,
    attributeRange: [5, 18],
    enhancementPoints: 5,
    maxSkillPoints: 500,
    minEnemies: 1,
    examples: ['TREVAS', 'INVASÃO', 'INIMIGO NATURAL'],
  },
  {
    id: 'adventure-fantasy',
    attributePoints: 111,
    attributeRange: [5, 20],
    enhancementPoints: 6,
    maxSkillPoints: 500,
    minEnemies: 1,
    examples: ['TORMENTA', 'ARCÁDIA', 'TEMPLÁRIOS'],
  },
  {
    id: 'medieval-horror',
    attributePoints: 101,
    attributeRange: [5, 18],
    enhancementPoints: 5,
    maxSkillPoints: 500,
    minEnemies: 1,
    examples: ['ARKANUN', 'INQUISIÇÃO'],
  },
  {
    id: 'espionage-heroic',
    attributePoints: 111,
    attributeRange: [5, 20],
    enhancementPoints: 6,
    maxSkillPoints: 500,
    minEnemies: 2,
    examples: [],
  },
  {
    id: 'immortals-heroes',
    attributePoints: 131,
    attributeRange: [12, 30],
    enhancementPoints: null,
    yearsPerEnhancementPoint: 20,
    maxSkillPoints: null,
    minEnemies: 2,
    examples: ['ANJOS', 'DEMÔNIOS', 'VAMPIROS', 'SPIRITUM'],
  },
]
