import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../../test/renderWithProviders.tsx'
import { SectionHeading } from './index.tsx'

describe('SectionHeading', () => {
  it('renders the eyebrow, a level 2 heading and the status tag', () => {
    renderWithProviders(<SectionHeading eyebrow="Eyebrow" title="Title" status="planned" />)

    expect(screen.getByText('Eyebrow')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Title' })).toBeInTheDocument()
    expect(screen.getByText('Planned')).toBeInTheDocument()
  })

  it('has no tag by default', () => {
    renderWithProviders(<SectionHeading eyebrow="Eyebrow" title="Title" />)

    expect(screen.queryByText('Planned')).not.toBeInTheDocument()
  })
})
