import { createGlobalStyle, type DefaultTheme } from 'styled-components'
import { BAND_TOKENS, colorProperty, DARK_TOKENS, LIGHT_TOKENS, type ColorToken } from './tokens.ts'

const colorTokens = Object.keys({ ...LIGHT_TOKENS, ...BAND_TOKENS }) as ColorToken[]

/** Theme of the application. Its colors are CSS variables, so it is the same in light and dark. */
export const defaultTheme: DefaultTheme = {
  colors: Object.fromEntries(
    colorTokens.map((token) => [token, `var(${colorProperty(token)})`]),
  ) as DefaultTheme['colors'],
  fonts: {
    display: "'EB Garamond', Georgia, serif",
    body: "'Alegreya Sans', system-ui, sans-serif",
    mono: "'IBM Plex Mono', ui-monospace, monospace",
  },
}

function declarations(tokens: Partial<Record<ColorToken, string>>): string {
  return Object.entries(tokens)
    .map(([token, value]) => `${colorProperty(token as ColorToken)}: ${value};`)
    .join('\n')
}

/** Design tokens of both themes, base typography and links. */
export const GlobalStyle = createGlobalStyle`
  :root {
    ${declarations(BAND_TOKENS)}
  }

  :root[data-theme='light'] {
    color-scheme: light;
    ${declarations(LIGHT_TOKENS)}
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    ${declarations(DARK_TOKENS)}
  }

  *, *::before, *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.ink};
    font-family: ${({ theme }) => theme.fonts.body};
    overflow-wrap: break-word;
  }

  h1, h2, h3, p {
    margin: 0;
  }

  a {
    color: ${({ theme }) => theme.colors.accentText};
    text-decoration: none;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.accentHover};
    text-decoration: underline;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accentText};
    outline-offset: 2px;
  }
`
