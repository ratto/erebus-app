import { useEffect } from 'react'

/**
 * Scrolls to the section named by the URL hash on the first render: the element did not exist yet
 * when the browser looked for it.
 */
export function useHashScroll(): void {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [])
}
