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
      <li>{t('nav.roadmap')}</li>
    </ul>
  )
}

function renderProbe() {
  render(
    <AppProviders>
      <Probe />
    </AppProviders>,
  )
}

describe('AppProviders', () => {
  it('gives its children the store, query client, theme and translations', () => {
    renderProbe()

    expect(screen.getByText('language: en')).toBeInTheDocument()
    expect(screen.getByText('query client: true')).toBeInTheDocument()
    expect(screen.getByText('default theme: true')).toBeInTheDocument()
    expect(screen.getByText('Roadmap')).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('data-theme', 'light')
  })

  it('starts with the stored preferences', () => {
    window.localStorage.setItem('erebus.preferences', '{"language":"pt-BR","themeChoice":"dark"}')

    renderProbe()

    expect(screen.getByText('Roteiro')).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
    expect(document.documentElement).toHaveAttribute('lang', 'pt-BR')
  })
})
