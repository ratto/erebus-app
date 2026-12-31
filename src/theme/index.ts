import { createGlobalStyle, type DefaultTheme } from 'styled-components'

/** Theme applied to the whole application. */
export const defaultTheme: DefaultTheme = {
  colors: {
    background: '#ffffff',
    text: '#1a1a1a',
  },
}

/** Page-wide style: removes the browser default margin so pages fill the viewport. */
export const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
  }
`
