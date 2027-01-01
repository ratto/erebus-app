import { css } from 'styled-components'

/** Spacing around the content of a page section. */
export const sectionPadding = css`
  padding: clamp(48px, 6vw, 104px) clamp(20px, 4vw, 72px);
`

/** Uppercase monospaced label. */
export const monoLabel = css`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.inkMuted};
`

/** Monospaced uppercase control, such as a button. */
export const monoControl = css`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`

/** Supporting paragraph of a section. */
export const leadText = css`
  font-size: 19px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.inkSecondary};
  text-wrap: pretty;
`

/** Data table of the Codex design system: ink header block and striped rows. */
export const dataTable = css`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 16px;

  thead th {
    ${monoLabel}
    padding: 8px 16px;
    font-weight: 500;
    text-align: left;
    background: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.surface};
  }

  tbody tr:nth-child(even) {
    background: ${({ theme }) => theme.colors.bg};
  }

  tbody tr + tr {
    border-top: 1px solid ${({ theme }) => theme.colors.ruleRow};
  }

  tbody th,
  td {
    padding: 10px 16px;
    text-align: left;
  }

  tbody th {
    font-weight: 500;
  }
`
