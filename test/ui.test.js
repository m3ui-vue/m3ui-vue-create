import { describe, expect, it } from 'vitest'
import { goodbye, greeting, localeReaction, reactions } from '../src/ui.js'
import { topics } from '../src/phrases.js'
import { locales, templates } from '../src/scaffold.js'

describe("Bambo's lines", () => {
  it('has something to say for every template, package manager and locale', () => {
    expect(greeting()).toBeTruthy()
    for (const t of Object.keys(templates)) expect(reactions.template(t)).toBeTruthy()
    for (const pm of ['pnpm', 'npm', 'yarn', 'bun']) expect(reactions.pm(pm)).toBeTruthy()
    for (const l of Object.keys(locales)) {
      expect(localeReaction(l)).toBeTruthy()
      expect(goodbye(l)).toBeTruthy()
    }
    expect(reactions.name('Zorblax', 'zorblax')).toContain('Zorblax')
    expect(reactions.palette('Teal')).toContain('Teal')
    for (const n of [[], ['router'], ['pinia', 'vitest'], ['router', 'pinia', 'vueuse', 'vitest']]) expect(reactions.extras(n)).toBeTruthy()
  })

  it('notices what a name is about', () => {
    const lines = (i) => topics[i][1].map((l) => l.replaceAll('{title}', 'X'))
    const topicOf = (name) => topics.findIndex(([, ls]) => ls.map((l) => l.replaceAll('{title}', 'X')).includes(reactions.name('X', name)))
    expect(topicOf('my-blog')).toBe(topics.findIndex(([k]) => k.includes('blog')))
    expect(topicOf('mitienda')).toBe(topics.findIndex(([k]) => k.includes('tienda')))
    expect(topicOf('ai-helper')).toBe(topics.findIndex(([k]) => k.includes('ai')))
    // Short keywords count only as whole words: "mail" is no AI app
    expect(topicOf('mailbox')).toBe(-1)
    expect(lines(0).length).toBeGreaterThan(1)
    expect(reactions.name('M3ui App', 'm3ui-app')).toBeTruthy()
  })
})
