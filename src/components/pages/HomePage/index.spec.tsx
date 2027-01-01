import { render, screen } from '@testing-library/react'
import { ThemeProvider } from 'styled-components'
import { describe, expect, it, vi } from 'vitest'
import { useHello } from '../../../hooks/hello/index.ts'
import { defaultTheme } from '../../../theme/index.ts'
import { HomePage } from './index.tsx'

vi.mock('../../../hooks/hello/index.ts', () => ({ useHello: vi.fn() }))

describe('HomePage', () => {
  it('renders the message exposed by its ViewModel', () => {
    vi.mocked(useHello).mockReturnValue({ message: 'Mocked greeting' })

    render(
      <ThemeProvider theme={defaultTheme}>
        <HomePage />
      </ThemeProvider>,
    )

    expect(screen.getByRole('heading', { name: 'Mocked greeting' })).toHaveAttribute(
      'data-cy',
      'home-title',
    )
  })
})
