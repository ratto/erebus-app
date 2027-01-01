let systemDark = false
const listeners = new Set<() => void>()

/** Changes the color scheme reported by the `matchMedia` stub and notifies its listeners. */
export function setSystemDark(dark: boolean): void {
  systemDark = dark
  listeners.forEach((listener) => listener())
}

/** Replaces `window.matchMedia`, which jsdom does not implement. */
export function installMatchMedia(): void {
  window.matchMedia = (query) =>
    ({
      get matches() {
        return systemDark && query === '(prefers-color-scheme: dark)'
      },
      media: query,
      addEventListener: (_: string, listener: () => void) => listeners.add(listener),
      removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    }) as unknown as MediaQueryList
}
