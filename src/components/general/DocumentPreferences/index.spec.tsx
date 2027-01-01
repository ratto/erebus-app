import { render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useDocumentPreferences } from '../../../hooks/documentPreferences/index.ts'
import { DocumentPreferences } from './index.tsx'

vi.mock('../../../hooks/documentPreferences/index.ts', () => ({ useDocumentPreferences: vi.fn() }))

describe('DocumentPreferences', () => {
  it('calls its ViewModel and renders nothing', () => {
    const { container } = render(<DocumentPreferences />)

    expect(useDocumentPreferences).toHaveBeenCalled()
    expect(container).toBeEmptyDOMElement()
  })
})
