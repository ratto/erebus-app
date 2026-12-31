import { useQueryClient } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { useTheme } from 'styled-components'
import { describe, expect, it } from 'vitest'
import type { RootState } from '../../../store/index.ts'
import { defaultTheme } from '../../../theme/index.ts'
import { AppProviders } from './index.tsx'

function Probe() {
  const language = useSelector((state: RootState) => state.preferences.language)
  const hasQueryClient = Boolean(useQueryClient())
  const theme = useTheme()
  const { t } = useTranslation()

  return (
    <ul>
      <li>language: {language}</li>
      <li>query client: {String(hasQueryClient)}</li>
      <li>default theme: {String(theme === defaultTheme)}</li>
      <li>{t('home.title')}</li>
    </ul>
  )
}

describe('AppProviders', () => {
  it('gives its children the store, query client, theme and translations', () => {
    render(
      <AppProviders>
        <Probe />
      </AppProviders>,
    )

    expect(screen.getByText('language: en')).toBeInTheDocument()
    expect(screen.getByText('query client: true')).toBeInTheDocument()
    expect(screen.getByText('default theme: true')).toBeInTheDocument()
    expect(screen.getByText('Hello, Erebus')).toBeInTheDocument()
  })
})
