import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { monoLabel } from '../../../theme/layout.ts'

const HIGHLIGHTS = ['categories', 'response', 'coverage'] as const

const Panel = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: ${({ theme }) => theme.colors.rule};
  border: 1px solid ${({ theme }) => theme.colors.rule};
`

const Item = styled.li`
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 20px 22px;
  background: ${({ theme }) => theme.colors.surface};
`

const Label = styled.div`
  ${monoLabel}
`

const Value = styled.div<{ $accent: boolean }>`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(28px, 3vw, 40px);
  line-height: 1.1;
  color: ${({ $accent, theme }) => ($accent ? theme.colors.accentText : theme.colors.ink)};
`

const Detail = styled.div`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.inkMuted};
`

/** Three key facts about the planned catalog. */
export function HighlightsPanel() {
  const { t } = useTranslation()

  return (
    <Panel>
      {HIGHLIGHTS.map((highlight) => (
        <Item key={highlight}>
          <Label>{t(`highlights.${highlight}.label`)}</Label>
          <Value $accent={highlight === 'coverage'}>{t(`highlights.${highlight}.value`)}</Value>
          <Detail>{t(`highlights.${highlight}.detail`)}</Detail>
        </Item>
      ))}
    </Panel>
  )
}
