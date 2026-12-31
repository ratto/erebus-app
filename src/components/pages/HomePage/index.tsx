import styled from 'styled-components'
import { useHello } from '../../../hooks/hello/index.ts'

const Container = styled.main`
  min-height: 100vh;
  display: grid;
  place-content: center;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: system-ui, sans-serif;
`

/** Hello world page of the application. */
export function HomePage() {
  const { message } = useHello()

  return (
    <Container>
      <h1 data-cy="home-title">{message}</h1>
    </Container>
  )
}
