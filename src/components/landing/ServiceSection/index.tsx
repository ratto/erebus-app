import { useTranslation } from 'react-i18next'
import styled, { css } from 'styled-components'
import { leadText, monoLabel, sectionPadding } from '../../../theme/layout.ts'
import { SectionHeading } from '../../general/SectionHeading/index.tsx'
import { StatusTag, type Status } from '../../general/StatusTag/index.tsx'
import { SearchPreview } from '../SearchPreview/index.tsx'

const PROJECTS: readonly Readonly<{ id: 'api' | 'app' | 'engine'; status: Status }>[] = [
  { id: 'api', status: 'inConstruction' },
  { id: 'app', status: 'inConstruction' },
  { id: 'engine', status: 'planned' },
]

const Section = styled.section`
  ${sectionPadding}
  display: flex;
  flex-direction: column;
  gap: clamp(28px, 3vw, 48px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
`

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: flex-end;
  justify-content: space-between;
`

const Intro = styled.p`
  ${leadText}
  max-width: 52ch;
`

const Cards = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: 1px;
`

const Card = styled.li<{ $later: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 26px 24px;
  outline: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ $later, theme }) => ($later ? theme.colors.bg : theme.colors.surface)};
  color: ${({ theme }) => theme.colors.inkSecondary};

  ${({ $later }) =>
    !$later &&
    css`
      h3 {
        color: ${({ theme }) => theme.colors.ink};
      }
    `}
`

const Name = styled.div<{ $later: boolean }>`
  ${monoLabel}
  color: ${({ $later, theme }) => ($later ? theme.colors.inkMuted : theme.colors.accentText)};
`

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 400;
  font-size: 28px;
  line-height: 1.1;
`

const Text = styled.p`
  font-size: 16px;
  line-height: 1.5;
`

/** The three projects of the ecosystem and a preview of a search. */
export function ServiceSection() {
  const { t } = useTranslation()

  return (
    <Section id="service">
      <Top>
        <SectionHeading eyebrow={t('service.eyebrow')} title={t('service.title')} status="inConstruction" />
        <Intro>{t('service.intro')}</Intro>
      </Top>
      <Cards>
        {PROJECTS.map(({ id, status }) => (
          <Card key={id} $later={status === 'planned'}>
            <Name $later={status === 'planned'}>{t(`service.${id}.name`)}</Name>
            <Title>{t(`service.${id}.title`)}</Title>
            <StatusTag status={status} />
            <Text>{t(`service.${id}.text`)}</Text>
          </Card>
        ))}
      </Cards>
      <SearchPreview />
    </Section>
  )
}
