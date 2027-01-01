import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { DAEMON_WIKI_URL, REPOSITORIES } from '../../../domain/content/externalLinks.ts'
import { monoLabel } from '../../../theme/layout.ts'

const Footer = styled.footer`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: space-between;
  align-items: flex-end;
  padding: clamp(40px, 5vw, 72px) clamp(20px, 4vw, 72px);
  border-top: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  max-width: 60ch;
  font-size: 16px;
  line-height: 1.5;
`

const Name = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 30px;
  color: ${({ theme }) => theme.colors.ink};
`

const Label = styled.div`
  ${monoLabel}
`

const Links = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  line-height: 1.9;
`

const Manual = styled.div`
  ${monoLabel}
`

/** Page footer: summary, credits, license and external links. */
export function SiteFooter() {
  const { t } = useTranslation()

  return (
    <Footer data-cy="site-footer">
      <Column>
        <Name>Project Erebus</Name>
        <p>{t('footer.summary')}</p>
        <p>{t('footer.credits')}</p>
        <Manual>{t('footer.manual')}</Manual>
      </Column>
      <Column>
        <Label>{t('footer.wiki')}</Label>
        <Links>
          <li>
            <a href={DAEMON_WIKI_URL} rel="noreferrer">
              wiki.daemon.com.br
            </a>
          </li>
        </Links>
        <Label>{t('footer.repositories')}</Label>
        <Links>
          {REPOSITORIES.map((repository) => (
            <li key={repository.name}>
              <a href={repository.url} rel="noreferrer">
                {repository.name}
              </a>
            </li>
          ))}
        </Links>
      </Column>
    </Footer>
  )
}
