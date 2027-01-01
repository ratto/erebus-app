import 'styled-components'
import type { ColorToken } from './tokens.ts'

declare module 'styled-components' {
  export interface DefaultTheme {
    readonly colors: Readonly<Record<ColorToken, string>>
    readonly fonts: Readonly<{
      display: string
      body: string
      mono: string
    }>
  }
}
