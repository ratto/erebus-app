import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { monoLabel } from '../../../theme/layout.ts'
import { LanguageSelector } from '../../general/LanguageSelector/index.tsx'
import { ThemeSelector } from '../../general/ThemeSelector/index.tsx'

const SECTIONS = ['service', 'campaigns', 'roadmap', 'api'] as const

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  padding: 18px clamp(20px, 4vw, 72px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
`

const Brand = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
`

const Name = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 27px;
  letter-spacing: 0.02em;
`

const Phase = styled.div`
  ${monoLabel}
`

const Navigation = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  font-size: 15px;

  a {
    color: ${({ theme }) => theme.colors.inkSecondary};
  }
`

const Selectors = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

/** Page header: project name, links to the sections and the language and theme selectors. */
export function SiteHeader() {
  const { t } = useTranslation()

  return (
    <Header>
      <Brand>
        <Name>Project Erebus</Name>
        <Phase>{t('header.phase')}</Phase>
      </Brand>
      <Navigation aria-label={t('nav.label')}>
        {SECTIONS.map((section) => (
          <a key={section} href={`#${section}`} data-cy={`nav-${section}`}>
            {t(`nav.${section}`)}
          </a>
        ))}
      </Navigation>
      <Selectors>
        <LanguageSelector />
        <ThemeSelector />
      </Selectors>
    </Header>
  )
}
