import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { PREVIEW_WEAPONS, type PreviewWeapon } from '../../../domain/content/previewWeapons.ts'
import { dataTable, monoControl, monoLabel } from '../../../theme/layout.ts'
import { StatusTag } from '../../general/StatusTag/index.tsx'

const COLUMNS = ['weapon', 'damage', 'initiative', 'range'] as const

const Preview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
`

const Heading = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
`

const Title = styled.h3`
  ${monoLabel}
  font-weight: 400;
  letter-spacing: 0.18em;
`

const Frame = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.surface};
`

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.rule};
`

const Field = styled.div`
  flex: 1 1 260px;
  min-width: 0;
  padding: 9px 12px;
  border: 1px solid ${({ theme }) => theme.colors.rule};
  background: ${({ theme }) => theme.colors.bg};
  font-size: 16px;
  color: ${({ theme }) => theme.colors.inkMuted};
`

const Button = styled.div`
  ${monoControl}
  display: flex;
  align-items: center;
  padding: 9px 18px;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.surface};
`

const Scroll = styled.div`
  overflow-x: auto;
`

const Table = styled.table`
  ${dataTable}
  min-width: 480px;

  td {
    white-space: nowrap;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 13px;
  }
`

function formatRange(range: PreviewWeapon['range']): string {
  return range ? `${range.normal} m / ${range.maximum} m` : '—'
}

/** Static picture of a future search, with real catalog values. Nothing in it is interactive. */
export function SearchPreview() {
  const { t } = useTranslation()

  return (
    <Preview data-cy="search-preview">
      <Heading>
        <Title>{t('preview.title')}</Title>
        <StatusTag status="planned" />
      </Heading>
      <Frame>
        <Controls aria-hidden="true">
          <Field>{t('preview.placeholder')}</Field>
          <Button>{t('preview.button')}</Button>
        </Controls>
        {/* Focusable, so the table can be scrolled with the keyboard on narrow screens. */}
        <Scroll role="region" aria-label={t('preview.title')} tabIndex={0}>
          <Table>
            <thead>
              <tr>
                {COLUMNS.map((column) => (
                  <th key={column} scope="col">
                    {t(`preview.columns.${column}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PREVIEW_WEAPONS.map((weapon) => (
                <tr key={weapon.id}>
                  <th scope="row">{t(`preview.weapons.${weapon.id}`)}</th>
                  <td>{weapon.damage}</td>
                  <td>{weapon.initiative}</td>
                  <td>{formatRange(weapon.range)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Scroll>
      </Frame>
    </Preview>
  )
}
