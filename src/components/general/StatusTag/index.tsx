import { useTranslation } from 'react-i18next'
import styled, { css } from 'styled-components'
import { monoLabel } from '../../../theme/layout.ts'

export type Status = 'planned' | 'inConstruction'

const Tag = styled.span<{ $status: Status }>`
  ${monoLabel}
  display: inline-block;
  padding: 2px 8px;
  border: 1px ${({ $status }) => ($status === 'planned' ? 'dashed' : 'solid')} currentColor;
  ${({ $status, theme }) =>
    $status === 'inConstruction' &&
    css`
      color: ${theme.colors.accentText};
    `}
`

/** Marks something that does not exist yet as planned or in construction. */
export function StatusTag({ status }: Readonly<{ status: Status }>) {
  const { t } = useTranslation()

  return (
    <Tag $status={status} data-status={status}>
      {t(`status.${status}`)}
    </Tag>
  )
}
