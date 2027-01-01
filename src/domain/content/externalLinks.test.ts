import { describe, expect, it } from 'vitest'
import { DAEMON_WIKI_URL, REPOSITORIES } from './externalLinks.ts'

describe('external links', () => {
  it('points to the wiki and the four public repositories', () => {
    expect(DAEMON_WIKI_URL).toBe('https://wiki.daemon.com.br')
    expect(REPOSITORIES.map((repository) => repository.url)).toEqual([
      'https://github.com/ratto/erebus-project',
      'https://github.com/ratto/erebus-app',
      'https://github.com/ratto/erebus-api',
      'https://github.com/ratto/erebus-engine',
    ])
  })
})
