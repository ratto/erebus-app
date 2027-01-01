/** Melee weapon shown in the static search preview (`equipment/melee-weapons`). */
export interface PreviewWeapon {
  readonly id: 'long-sword' | 'rapier' | 'military-axe' | 'hunting-spear'
  readonly damage: string
  readonly initiative: number
  /** Ranges in meters, or `null` for a weapon that cannot be thrown. */
  readonly range: Readonly<{ normal: number; maximum: number }> | null
}

/** Rows of the search preview, with real catalog values. */
export const PREVIEW_WEAPONS: readonly PreviewWeapon[] = [
  { id: 'long-sword', damage: '1d10', initiative: -5, range: null },
  { id: 'rapier', damage: '1d6+2', initiative: -3, range: null },
  { id: 'military-axe', damage: '1d6+2', initiative: -7, range: null },
  { id: 'hunting-spear', damage: '1d6', initiative: -6, range: { normal: 15, maximum: 30 } },
]
