import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { monoLabel, sectionPadding } from '../../../theme/layout.ts'
import { SectionHeading } from '../../general/SectionHeading/index.tsx'
import { StatusTag, type Status } from '../../general/StatusTag/index.tsx'

const PHASES: readonly Readonly<{ id: 'phase1' | 'phase2' | 'afterMvp'; status: Status }>[] = [
  { id: 'phase1', status: 'inConstruction' },
  { id: 'phase2', status: 'planned' },
  { id: 'afterMvp', status: 'planned' },
]

const Section = styled.section`
  ${sectionPadding}
  display: flex;
  flex-direction: column;
  gap: clamp(24px, 3vw, 40px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
`

const Phases = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  gap: 1px;
`

const Phase = styled.li`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 22px;
  outline: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.bg};
`

const Label = styled.h3`
  ${monoLabel}
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.colors.accentText};
`

const Text = styled.p`
  font-size: 17px;
  line-height: 1.45;
`

/** Phases of the project and their status, without dates. */
export function RoadmapSection() {
  const { t } = useTranslation()

  return (
    <Section id="roadmap">
      <SectionHeading eyebrow={t('roadmap.eyebrow')} title={t('roadmap.title')} />
      <Phases>
        {PHASES.map(({ id, status }) => (
          <Phase key={id}>
            <Label>{t(`roadmap.${id}.label`)}</Label>
            <StatusTag status={status} />
            <Text>{t(`roadmap.${id}.text`)}</Text>
          </Phase>
        ))}
      </Phases>
    </Section>
  )
}
