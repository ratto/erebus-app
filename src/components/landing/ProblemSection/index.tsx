import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { leadText, sectionPadding } from '../../../theme/layout.ts'
import { SectionHeading } from '../../general/SectionHeading/index.tsx'

const Section = styled.section`
  ${sectionPadding}
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: clamp(28px, 3vw, 56px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
`

const Column = styled.div<{ $second?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
  padding-left: 22px;
  border-left: 3px solid ${({ $second, theme }) => ($second ? theme.colors.accent2 : theme.colors.accent)};
`

const Paragraph = styled.p`
  ${leadText}
`

/** The problem the project solves. */
export function ProblemSection() {
  const { t } = useTranslation()

  return (
    <Section>
      <SectionHeading eyebrow={t('problem.eyebrow')} title={t('problem.title')} />
      <Column>
        <Paragraph>{t('problem.lookup')}</Paragraph>
        <Paragraph>{t('problem.sources')}</Paragraph>
      </Column>
      <Column $second>
        <Paragraph>{t('problem.cost')}</Paragraph>
        <Paragraph>{t('problem.risk')}</Paragraph>
      </Column>
    </Section>
  )
}
