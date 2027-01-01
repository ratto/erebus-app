import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { useThemePreference } from '../../../hooks/themePreference/index.ts'
import { monoControl } from '../../../theme/layout.ts'

const Button = styled.button`
  ${monoControl}
  font-size: 12px;
  padding: 7px 12px;
  border: 1px solid ${({ theme }) => theme.colors.ink};
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;
`

/** Button that shows the current theme and switches to the other one. */
export function ThemeSelector() {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useThemePreference()
  const label = t('theme.button', { theme: t(`theme.${theme}`) })
  const action = t(theme === 'dark' ? 'theme.switchToLight' : 'theme.switchToDark')

  return (
    // The accessible name starts with the visible text, so voice control can find the button.
    <Button type="button" aria-label={`${label}. ${action}`} onClick={toggleTheme} data-cy="theme-selector">
      {label}
    </Button>
  )
}
