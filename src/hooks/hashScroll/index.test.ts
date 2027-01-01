import { renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useHashScroll } from './index.ts'

function addSection(id: string) {
  const section = document.createElement('section')
  section.id = id
  section.scrollIntoView = vi.fn()
  document.body.append(section)
  return section
}

describe('useHashScroll', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
    document.body.innerHTML = ''
  })

  it('scrolls to the section of the URL', () => {
    const section = addSection('roadmap')
    window.history.replaceState(null, '', '/#roadmap')

    renderHook(() => useHashScroll())

    expect(section.scrollIntoView).toHaveBeenCalledOnce()
  })

  it('does not scroll without a hash', () => {
    const section = addSection('roadmap')

    renderHook(() => useHashScroll())

    expect(section.scrollIntoView).not.toHaveBeenCalled()
  })

  it('ignores a hash without a matching section', () => {
    window.history.replaceState(null, '', '/#nowhere')

    expect(() => renderHook(() => useHashScroll())).not.toThrow()
  })
})
