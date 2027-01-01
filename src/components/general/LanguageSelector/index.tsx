import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import type { Language } from '../../../domain/preferences/index.ts'
import { useLanguagePreference } from '../../../hooks/languagePreference/index.ts'
import { monoControl } from '../../../theme/layout.ts'

const OPTIONS: readonly Readonly<{ language: Language; label: string; testId: string }>[] = [
  { language: 'en', label: 'EN', testId: 'language-en' },
  { language: 'pt-BR', label: 'PT-BR', testId: 'language-pt-br' },
]

const Group = styled.div`
  display: flex;
  border: 1px solid ${({ theme }) => theme.colors.ink};
`

const Option = styled.button`
  ${monoControl}
  font-size: 12px;
  padding: 7px 12px;
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;

  &[aria-pressed='true'] {
    background: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.surface};
  }
`

/** Buttons that choose the language of the page. */
export function LanguageSelector() {
  const { t } = useTranslation()
  const { language, selectLanguage } = useLanguagePreference()

  return (
    <Group role="group" aria-label={t('language.label')}>
      {OPTIONS.map((option) => (
        <Option
          key={option.language}
          type="button"
          aria-pressed={language === option.language}
          onClick={() => selectLanguage(option.language)}
          data-cy={option.testId}
        >
          {option.label}
        </Option>
      ))}
    </Group>
  )
}
