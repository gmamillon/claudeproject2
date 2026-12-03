import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

type Messages = { [key: string]: string | Messages }

function load(locale: string): Messages {
  return JSON.parse(
    readFileSync(new URL(`../i18n/locales/${locale}.json`, import.meta.url), 'utf8')
  )
}

function flatKeys(messages: Messages, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === 'string' ? [`${prefix}${key}`] : flatKeys(value, `${prefix}${key}.`)
  )
}

describe('i18n locales', () => {
  it('exposes the same keys in French and English', () => {
    expect(flatKeys(load('fr')).sort()).toEqual(flatKeys(load('en')).sort())
  })
})
