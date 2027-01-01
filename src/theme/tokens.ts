/** Color tokens that change with the theme (design system v1.1, Codex). */
export const LIGHT_TOKENS = {
  bg: '#EFE6D4',
  surface: '#F7F1E3',
  ink: '#211B14',
  inkSecondary: '#4A4034',
  inkMuted: '#6B5E4B',
  rule: '#CBBC9E',
  ruleRow: '#DED0B4',
  accent: '#A32A1E',
  accentText: '#A32A1E',
  accentHover: '#7E1E15',
  accent2: '#9C7A2E',
} as const

export type ThemeColor = keyof typeof LIGHT_TOKENS

export const DARK_TOKENS: Readonly<Record<ThemeColor, string>> = {
  bg: '#12100E',
  surface: '#1B1815',
  ink: '#E8E0D0',
  inkSecondary: '#CFC5B2',
  inkMuted: '#9A8F7D',
  rule: '#332C24',
  ruleRow: '#2B251E',
  accent: '#C43A22',
  accentText: '#E0563B',
  accentHover: '#E0563B',
  accent2: '#A98A3E',
}

/** Inverted band, dark in both themes. */
export const BAND_TOKENS = {
  bandBg: '#0B0A09',
  bandSurface: '#141210',
  bandRule: '#332C24',
  bandInk: '#E8E0D0',
  bandInkSecondary: '#9A8F7D',
  bandAccentText: '#E0563B',
  bandAccent2: '#A98A3E',
} as const

export type ColorToken = ThemeColor | keyof typeof BAND_TOKENS

/** Name of the CSS custom property of a color token. */
export function colorProperty(token: ColorToken): string {
  return `--color-${token.replace(/[A-Z]|\d+/g, (part) => `-${part.toLowerCase()}`)}`
}
