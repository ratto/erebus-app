import { describe, expect, it } from 'vitest'
import { createI18n } from './index.ts'
import en from './locales/en.json'
import ptBR from './locales/pt-BR.json'

function keys(node: object, prefix = ''): string[] {
  return Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object' ? keys(value, `${prefix}${key}.`) : [`${prefix}${key}`],
  )
}

describe('translations', () => {
  it('has exactly the same keys in both locale files', () => {
    expect(keys(ptBR).sort()).toEqual(keys(en).sort())
  })

  it('creates an instance in the requested language', () => {
    expect(createI18n('en').t('nav.roadmap')).toBe('Roadmap')
    expect(createI18n('pt-BR').t('nav.roadmap')).toBe('Roteiro')
  })
})
