import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { useRouteErrorKind } from '../../../hooks/routeError/index.ts'

const Container = styled.main`
  box-sizing: border-box;
  min-height: 100vh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 12px;
  padding: 24px;
  text-align: center;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: system-ui, sans-serif;
`

const Title = styled.h1`
  margin: 0;
  font-size: 16px;
  font-weight: 500;
`

const Message = styled.p`
  margin: 0;
  font-size: 15px;
`

const HomeLink = styled.a`
  color: inherit;
  font-size: 15px;
`

/** Page shown for an unknown URL or when a page fails to render. */
export function ErrorPage() {
  const { kind } = useRouteErrorKind()
  const { t } = useTranslation()

  return (
    <Container data-cy="error-page" data-kind={kind}>
      <Title data-cy="error-title">{t(`error.${kind}.title`)}</Title>
      <Message data-cy="error-message">{t(`error.${kind}.message`)}</Message>
      {/* A full page load, not a router link: it restarts the application with clean state. */}
      <HomeLink href="/" data-cy="error-home-link">
        {t('error.backHome')}
      </HomeLink>
    </Container>
  )
}
