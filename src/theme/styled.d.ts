import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    readonly colors: Readonly<{
      background: string
      text: string
    }>
  }
}
