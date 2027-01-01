import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { CAMPAIGN_TYPES } from '../../../domain/content/campaignTypes.ts'
import { dataTable, leadText, sectionPadding } from '../../../theme/layout.ts'
import { SectionHeading } from '../../general/SectionHeading/index.tsx'

const COLUMNS = ['type', 'attributes', 'enhancements', 'skills', 'enemies', 'examples'] as const

const Section = styled.section`
  ${sectionPadding}
  display: flex;
  flex-direction: column;
  gap: clamp(24px, 3vw, 40px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
`

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: flex-end;
  justify-content: space-between;
`

const Intro = styled.p`
  ${leadText}
  max-width: 54ch;
`

const Scroll = styled.div`
  overflow-x: auto;
  border: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
`

const Table = styled.table`
  ${dataTable}
  min-width: 720px;

  td:not(:last-child) {
    white-space: nowrap;
  }

  td {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 13px;
  }

  td:last-child {
    min-width: 260px;
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 15px;
    color: ${({ theme }) => theme.colors.inkMuted};
  }

  tr[data-highlight='true'] th {
    box-shadow: none;
    border-left: 3px solid ${({ theme }) => theme.colors.accent};
  }
`

const Note = styled.p`
  font-size: 16px;
  line-height: 1.5;
  max-width: 90ch;
  color: ${({ theme }) => theme.colors.inkMuted};
`

/** Starting budgets of the campaign types of the rulebook. */
export function CampaignTypesSection() {
  const { t } = useTranslation()
  const title = t('campaigns.title')

  return (
    <Section id="campaigns">
      <Top>
        <SectionHeading eyebrow={t('campaigns.eyebrow')} title={title} />
        <Intro>{t('campaigns.intro')}</Intro>
      </Top>
      {/* Focusable, so the table can be scrolled with the keyboard on narrow screens. */}
      <Scroll role="region" aria-label={title} tabIndex={0}>
        <Table data-cy="campaign-table">
          <thead>
            <tr>
              {COLUMNS.map((column) => (
                <th key={column} scope="col">
                  {t(`campaigns.columns.${column}`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CAMPAIGN_TYPES.map((campaign) => {
              const [minimum, maximum] = campaign.attributeRange
              const perYears = campaign.yearsPerEnhancementPoint

              return (
                <tr key={campaign.id} data-highlight={campaign.id === 'medieval-horror'}>
                  <th scope="row">{t(`campaigns.types.${campaign.id}`)}</th>
                  <td>{`${campaign.attributePoints} (${minimum}–${maximum})`}</td>
                  <td>
                    {campaign.enhancementPoints ??
                      (perYears ? t('campaigns.perYears', { years: perYears }) : '—')}
                  </td>
                  <td>{campaign.maxSkillPoints === null ? '—' : `≤ ${campaign.maxSkillPoints}`}</td>
                  <td>{t('campaigns.atLeast', { count: campaign.minEnemies })}</td>
                  <td>{campaign.examples.join(', ') || '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </Table>
      </Scroll>
      <Note>{t('campaigns.note')}</Note>
    </Section>
  )
}
