import { mkdtempSync, readFileSync, existsSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import { scaffold, templates, toPackageName, toTitle } from '../src/scaffold.js'

const root = mkdtempSync(join(tmpdir(), 'm3ui-create-'))
afterAll(() => rmSync(root, { recursive: true, force: true }))
const read = (dir, f) => readFileSync(join(dir, f), 'utf8')

describe('names', () => {
  it('makes a package name and a title', () => {
    expect(toPackageName('My Cool App')).toBe('my-cool-app')
    expect(toTitle('my-cool_app')).toBe('My Cool App')
    expect(toTitle('@me/boats')).toBe('Boats')
  })
})

describe.each(Object.keys(templates))('template %s', (template) => {
  const dir = join(root, template)
  const files = scaffold({ dir, name: `demo-${template}`, template, palette: 'teal', locale: 'es', pm: 'pnpm' })

  it('fills every placeholder', () => {
    for (const f of files) {
      if (/\.(png|ico|icns)$/.test(f)) continue
      expect(read(dir, f), f).not.toMatch(/__[A-Z][A-Z_]+__/)
    }
  })

  it('writes .gitignore and the pnpm settings', () => {
    expect(existsSync(join(dir, '.gitignore'))).toBe(true)
    expect(existsSync(join(dir, '_gitignore'))).toBe(false)
    expect(read(dir, 'pnpm-workspace.yaml')).toContain("'@m3ui-vue/*'")
    expect(JSON.parse(read(dir, 'package.json')).name).toBe(`demo-${template}`)
  })

  if (template !== 'plugin') {
    it('ships its first page and sets palette and locale', () => {
      if (templates[template].welcome) expect(existsSync(join(dir, templates[template].welcome))).toBe(true)
      if (template === 'nuxt') {
        expect(read(dir, 'nuxt.config.ts')).toContain("m3ui: { palette: 'teal', locale: 'es' }")
      } else {
        const main = template === 'electron' ? 'src/renderer/main.ts' : 'src/main.ts'
        expect(read(dir, main)).toContain("import { esLocale } from '@m3ui-vue/m3ui-vue/locales'")
        expect(read(dir, main)).toContain("createM3UI({ palette: 'teal', locale: esLocale })")
      }
    })
  }
})

describe('options', () => {
  it('adds Vue Router to the vite template', () => {
    const dir = join(root, 'router')
    scaffold({ dir, name: 'r', template: 'vite', router: true })
    expect(JSON.parse(read(dir, 'package.json')).dependencies['vue-router']).toBeTruthy()
    expect(read(dir, 'src/main.ts')).toContain('.use(router)')
    expect(read(dir, 'src/main.ts')).toContain('createM3UI()')
  })

  it('adds Pinia, VueUse and Vitest to the vite template, with the router or without', () => {
    for (const router of [false, true]) {
      const dir = join(root, `extras-${router}`)
      const files = scaffold({ dir, name: 'x', template: 'vite', router, pinia: true, vueuse: true, vitest: true, pm: 'pnpm' })
      const pkg = JSON.parse(read(dir, 'package.json'))
      expect(Object.keys(pkg.dependencies)).toEqual(expect.arrayContaining(['pinia', '@vueuse/core', ...(router ? ['vue-router'] : [])]))
      expect(Object.keys(pkg.devDependencies)).toEqual(expect.arrayContaining(['vitest', '@vue/test-utils', 'happy-dom']))
      expect(pkg.scripts.test).toBe('vitest')
      expect(read(dir, 'src/main.ts')).toContain(".use(createPinia())")
      expect(read(dir, 'vite.config.ts')).toContain("environment: 'happy-dom'")
      expect(read(dir, 'src/__tests__/app.test.ts')).toContain(router ? "'../views/HomeView.vue'" : "'../App.vue'")
      expect(files).toContain('src/stores/counter.ts')
      for (const f of files) if (!/\.(png|ico|icns)$/.test(f)) expect(read(dir, f), f).not.toMatch(/__[A-Z][A-Z_]+__/)
    }
    // None of them on other templates, nor when not asked
    const plain = join(root, 'extras-none')
    scaffold({ dir: plain, name: 'y', template: 'vite' })
    expect(read(plain, 'src/main.ts')).not.toContain('pinia')
    expect(existsSync(join(plain, 'src/__tests__'))).toBe(false)
    const nuxt = join(root, 'extras-nuxt')
    scaffold({ dir: nuxt, name: 'z', template: 'nuxt', pinia: true })
    expect(JSON.parse(read(nuxt, 'package.json')).dependencies.pinia).toBeUndefined()
  })

  it('reads right to left with Arabic', () => {
    const dir = join(root, 'ar')
    scaffold({ dir, name: 'ar', template: 'vite', locale: 'ar' })
    expect(read(dir, 'index.html')).toContain('<html lang="ar" dir="rtl">')
  })

  it('uses npm run in scripts and docs for npm', () => {
    const dir = join(root, 'npm')
    scaffold({ dir, name: 'n', template: 'tauri', pm: 'npm' })
    expect(read(dir, 'src-tauri/tauri.conf.json')).toContain('"beforeDevCommand": "npm run vite"')
    expect(read(dir, 'README.md')).toContain('npm run dev')
    expect(existsSync(join(dir, 'pnpm-workspace.yaml'))).toBe(false)
  })

  it('makes a Capacitor app: native splash handed to MSplash, app id from the name', () => {
    const dir = join(root, 'cap')
    scaffold({ dir, name: 'my-app', template: 'capacitor', pm: 'pnpm' })
    const pkg = JSON.parse(read(dir, 'package.json'))
    expect(pkg.dependencies['@m3ui-vue/capacitor']).toMatch(/^\^/)
    expect(pkg.devDependencies['@capacitor/cli']).toBeTruthy()
    expect(JSON.parse(read(dir, 'capacitor.config.json'))).toMatchObject({ appId: 'com.example.myapp', appName: 'My App', webDir: 'dist' })
    expect(read(dir, 'src/App.vue')).toContain('@shown="hideNativeSplash"')
    expect(read(dir, 'index.html')).toContain('viewport-fit=cover')
    expect(read(dir, 'README.md')).toContain('pnpm android')
  })

  it('opens the bootsplash in the desktop templates', () => {
    const e = join(root, 'boot-e')
    scaffold({ dir: e, name: 'b', template: 'electron' })
    expect(read(e, 'src/main/index.ts')).toContain('await splash.handoff(createWindow())')
    const t = join(root, 'boot-t')
    scaffold({ dir: t, name: 'b', template: 'tauri' })
    expect(read(t, 'src-tauri/src/main.rs')).toContain('tauri_plugin_m3ui::Splash::new()')
    expect(read(t, 'src-tauri/tauri.conf.json')).toContain('"visible": false')
  })

  it('the desktop templates are their playground: title bar options, a longer boot, MSplash after it', () => {
    for (const [template, app, splash] of [['electron', 'src/renderer/App.vue', 'src/renderer/SplashScreen.vue'], ['tauri', 'src/App.vue', 'src/SplashScreen.vue']]) {
      const dir = join(root, `pg-${template}`)
      scaffold({ dir, name: 'Pg App', template })
      expect(read(dir, app)).toContain('<SplashScreen />')
      expect(read(dir, app)).toContain('title="Pg App"')
      expect(read(dir, splash)).toContain('<MSplash v-model="open" title="Pg App"')
      expect(existsSync(join(dir, app.replace('App.vue', 'icon.png')))).toBe(true)
      expect(existsSync(join(dir, app.replace('App.vue', 'components/Welcome.vue')))).toBe(false)
    }
    expect(read(join(root, 'pg-electron'), 'src/main/index.ts')).toContain("splash.progress(value, status)")
    expect(read(join(root, 'pg-tauri'), 'src-tauri/src/main.rs')).toContain('splash.progress(Some(value), Some(status))')
  })

  it("won't write into a folder that isn't empty", () => {
    expect(() => scaffold({ dir: join(root, 'vite'), name: 'x', template: 'vite' })).toThrow(/isn't empty/)
  })
})
