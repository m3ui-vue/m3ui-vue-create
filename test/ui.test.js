import { describe, expect, it } from 'vitest'
import { goodbye, greeting, localeReaction, reactions } from '../src/ui.js'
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
    expect(reactions.name('Shop')).toContain('Shop')
    expect(reactions.palette('Teal')).toContain('Teal')
  })
})
