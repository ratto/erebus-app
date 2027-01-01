import { useTranslation } from 'react-i18next'
import styled, { css } from 'styled-components'
import { monoControl, monoLabel } from '../../../theme/layout.ts'
import { StatusTag } from '../../general/StatusTag/index.tsx'
import { HighlightsPanel } from '../HighlightsPanel/index.tsx'

const Section = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  gap: clamp(32px, 5vw, 80px);
  align-items: end;
  padding: clamp(56px, 8vw, 128px) clamp(20px, 4vw, 72px) clamp(48px, 6vw, 96px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
`

const Content = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
  min-width: 0;
`

const Eyebrow = styled.div`
  ${monoLabel}
  font-size: 12px;
  letter-spacing: 0.18em;
  color: ${({ theme }) => theme.colors.accentText};
`

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 500;
  font-size: clamp(46px, 7vw, 104px);
  line-height: 0.98;
  letter-spacing: 0.01em;
`

const Summary = styled.p`
  font-size: clamp(19px, 1.5vw, 23px);
  line-height: 1.5;
  max-width: 60ch;
  color: ${({ theme }) => theme.colors.inkSecondary};
  text-wrap: pretty;
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`

const button = css`
  ${monoControl}
  letter-spacing: 0.12em;
  padding: 12px 25px;
  border: 1px solid ${({ theme }) => theme.colors.ink};
`

const PrimaryLink = styled.a`
  ${button}

  &, &:hover {
    background: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.surface};
  }
`

const SecondaryLink = styled.a`
  ${button}

  &, &:hover {
    color: ${({ theme }) => theme.colors.ink};
  }
`

/** Opening section: headline, summary, links to sections and the highlights. */
export function HeroSection() {
  const { t } = useTranslation()

  return (
    <Section>
      <Content>
        <Eyebrow>{t('hero.eyebrow')}</Eyebrow>
        <StatusTag status="inConstruction" />
        <Title data-cy="hero-title">
          {t('hero.titleFirst')} <br />
          {t('hero.titleSecond')}
        </Title>
        <Summary>{t('hero.summary')}</Summary>
        <Actions>
          <PrimaryLink href="#service">{t('hero.serviceButton')}</PrimaryLink>
          <SecondaryLink href="#roadmap">{t('hero.roadmapButton')}</SecondaryLink>
        </Actions>
      </Content>
      <HighlightsPanel />
    </Section>
  )
}
