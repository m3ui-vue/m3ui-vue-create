// Creates a project from a template: copies it, fills the placeholders, and writes what the package manager needs.
// No prompts here (cli.js asks), so tests can call it directly.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { versions } from './versions.js'

const TEMPLATES_DIR = fileURLToPath(new URL('../templates', import.meta.url))

export const templates = {
  vite: { label: 'Vue + Vite', hint: 'a web app; optional Vue Router', welcome: 'src/components/Welcome.vue' },
  nuxt: { label: 'Nuxt', hint: 'server rendering, through @m3ui-vue/nuxt', welcome: 'app/components/Welcome.vue' },
  // The desktop templates are their package's playground (title bar options, bootsplash, MSplash), not the welcome page
  electron: { label: 'Electron', hint: 'desktop app with an M3 title bar (@m3ui-vue/electron)', welcome: null },
  tauri: { label: 'Tauri', hint: 'small desktop app on Rust (@m3ui-vue/tauri)', welcome: null },
  capacitor: { label: 'Capacitor', hint: 'Android and iOS app (@m3ui-vue/capacitor)', welcome: 'src/components/Welcome.vue' },
  plugin: { label: 'Plugin', hint: 'a package of your own m3ui-vue components', welcome: null },
}

/** Built-in locales: id → the export of @m3ui-vue/m3ui-vue/locales (English needs none) */
export const locales = {
  en: { label: 'English', exportName: null },
  es: { label: 'Español', exportName: 'esLocale' },
  pt: { label: 'Português', exportName: 'ptLocale' },
  fr: { label: 'Français', exportName: 'frLocale' },
  de: { label: 'Deutsch', exportName: 'deLocale' },
  pl: { label: 'Polski', exportName: 'plLocale' },
  ja: { label: '日本語', exportName: 'jaLocale' },
  zh: { label: '中文', exportName: 'zhLocale' },
  ko: { label: '한국어', exportName: 'koLocale' },
  ar: { label: 'العربية (right to left)', exportName: 'arLocale' },
}

/** The library's palettes (useColorPalette().palettes): id → label and seed. Purple is the default */
export const paletteInfo = {
  'purple': { label: 'Purple', seed: '#6750A4' },
  'indigo': { label: 'Indigo', seed: '#4355B9' },
  'navy': { label: 'Navy', seed: '#354BA0' },
  'blue': { label: 'Blue', seed: '#005AC1' },
  'cyan': { label: 'Cyan', seed: '#006874' },
  'teal': { label: 'Teal', seed: '#006B5F' },
  'green': { label: 'Green', seed: '#386A20' },
  'lime': { label: 'Lime', seed: '#4C6706' },
  'olive': { label: 'Olive', seed: '#636118' },
  'amber': { label: 'Amber', seed: '#785900' },
  'sand': { label: 'Sand', seed: '#715C2E' },
  'orange': { label: 'Orange', seed: '#8B5000' },
  'deep-orange': { label: 'Deep Orange', seed: '#96480A' },
  'brown': { label: 'Brown', seed: '#6E4C32' },
  'red': { label: 'Red', seed: '#B82000' },
  'coral': { label: 'Coral', seed: '#A03530' },
  'crimson': { label: 'Crimson', seed: '#9C4068' },
  'pink': { label: 'Pink', seed: '#9C4057' },
  'violet': { label: 'Violet', seed: '#7C39A4' },
  'slate': { label: 'Slate', seed: '#4A6269' },
  'graphite': { label: 'Graphite', seed: '#5C5C5C' },
  'charcoal': { label: 'Charcoal', seed: '#3C3C3C' },
  'steel': { label: 'Steel', seed: '#5A6A72' },
  'ash': { label: 'Ash', seed: '#6B6560' },
  'iron': { label: 'Iron', seed: '#505864' },
  'fog': { label: 'Fog', seed: '#625E6E' },
  'pewter': { label: 'Pewter', seed: '#5A6360' },
  'smoke': { label: 'Smoke', seed: '#4D5C66' },
  'stone': { label: 'Stone', seed: '#68635A' },
  'zinc': { label: 'Zinc', seed: '#585B5E' },
  'monochrome': { label: 'Monochrome', seed: '#000000' },
  'rust': { label: 'Rust', seed: '#9C441E' },
  'gold': { label: 'Gold', seed: '#715C00' },
  'emerald': { label: 'Emerald', seed: '#006D39' },
  'turquoise': { label: 'Turquoise', seed: '#006A68' },
  'cobalt': { label: 'Cobalt', seed: '#006684' },
  'sapphire': { label: 'Sapphire', seed: '#006399' },
  'amethyst': { label: 'Amethyst', seed: '#5953AC' },
  'magenta': { label: 'Magenta', seed: '#8D3F92' },
  'mauve': { label: 'Mauve', seed: '#914277' },
}

export const palettes = Object.keys(paletteInfo)

/** A valid npm package name from what the user typed */
export function toPackageName(input) {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/^[._]/, '')
    .replace(/[^a-z0-9-~@/._]+/g, '-')
}

/** "my-cool-app" → "My Cool App" */
export function toTitle(name) {
  const base = name.split('/').pop() ?? name
  return base
    .split(/[-_.\s]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ')
}

function runPrefix(pm) {
  return pm === 'npm' ? 'run ' : ''
}

/** Extra package.json entries, each on its own line after the template's last one */
function deps(list) {
  return Object.entries(list)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, v]) => `,\n    "${name}": "${v}"`)
    .join('')
}

/** The extras the vite template can add: `--<id>` on the command line */
export const extras = {
  router: { label: 'Vue Router', hint: 'pages, with a navigation bar' },
  pinia: { label: 'Pinia', hint: 'shared state, with an example store' },
  vueuse: { label: 'VueUse', hint: 'a big box of composables' },
  vitest: { label: 'Vitest', hint: 'unit tests, with a first one' },
}

function placeholders(o) {
  const loc = locales[o.locale] ?? locales.en
  const opts = []
  if (o.palette && o.palette !== 'purple') opts.push(`palette: '${o.palette}'`)
  if (loc.exportName) opts.push(`locale: ${loc.exportName}`)
  const nuxt = []
  if (o.palette && o.palette !== 'purple') nuxt.push(`palette: '${o.palette}'`)
  if (o.locale && o.locale !== 'en') nuxt.push(`locale: '${o.locale}'`)
  const safeTitle = o.title.replace(/["'<>`\\]/g, '')
  const plain = o.name.replace(/^@[^/]+\//, '')
  return {
    ...versions,
    __APP_NAME__: o.name,
    __APP_TITLE__: safeTitle,
    __CRATE_NAME__: plain.replace(/[^a-z0-9_]/g, '_').replace(/^(\d)/, '_$1'),
    __APP_IDENTIFIER__: `com.example.${plain.replace(/[^a-z0-9]/g, '')}`,
    __HTML_LANG__: o.locale || 'en',
    __HTML_DIR__: o.locale === 'ar' ? ' dir="rtl"' : '',
    __LOCALE_IMPORT__: loc.exportName ? `import { ${loc.exportName} } from '@m3ui-vue/m3ui-vue/locales'\n` : '',
    __M3UI_OPTIONS__: opts.length ? `{ ${opts.join(', ')} }` : '',
    __NUXT_M3UI__: `{ ${nuxt.join(', ')} }`.replace('{  }', '{}'),
    __EXTRA_DEPS__: deps({
      ...(o.router ? { 'vue-router': versions.__V_ROUTER__ } : {}),
      ...(o.pinia ? { pinia: versions.__V_PINIA__ } : {}),
      ...(o.vueuse ? { '@vueuse/core': versions.__V_VUEUSE__ } : {}),
    }),
    __EXTRA_DEV_DEPS__: deps(
      o.vitest ? { '@vue/test-utils': versions.__V_TEST_UTILS__, 'happy-dom': versions.__V_HAPPY_DOM__, vitest: versions.__V_VITEST__ } : {},
    ),
    __EXTRA_SCRIPTS__: o.vitest ? ',\n    "test": "vitest"' : '',
    __PINIA_IMPORT__: o.pinia ? "import { createPinia } from 'pinia'\n" : '',
    __PINIA_USE__: o.pinia ? '\n  .use(createPinia())' : '',
    __VITEST_REF__: o.vitest ? '/// <reference types="vitest/config" />\n' : '',
    __TEST_COMPONENT__: o.router ? 'views/HomeView' : 'App',
    __VITEST_CONFIG__: o.vitest ? "\n  test: { environment: 'happy-dom' }," : '',
    __PM__: o.pm,
    __RUN__: runPrefix(o.pm),
    __PM_RUN__: o.pm === 'npm' ? 'npm run' : o.pm === 'bun' ? 'bun run' : o.pm,
  }
}

const TEXT = /\.(vue|ts|js|mjs|json|html|css|md|toml|rs|yaml|svg)$|^_gitignore$/

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

/**
 * Writes the project.
 * @param {{ dir: string, name: string, title?: string, template: keyof typeof templates, palette?: string,
 *   locale?: string, router?: boolean, pinia?: boolean, vueuse?: boolean, vitest?: boolean,
 *   pm?: 'pnpm' | 'npm' | 'yarn' | 'bun' }} options
 * @returns {string[]} the files written, relative to `dir`
 */
export function scaffold(options) {
  const o = { title: toTitle(options.name), palette: 'purple', locale: 'en', pm: 'npm', ...options }
  const t = templates[o.template]
  if (!t) throw new Error(`Unknown template '${o.template}' (${Object.keys(templates).join(', ')})`)
  for (const k of Object.keys(extras)) o[k] = o.template === 'vite' && !!o[k]
  if (existsSync(o.dir) && readdirSync(o.dir).length) throw new Error(`${o.dir} isn't empty`)
  mkdirSync(o.dir, { recursive: true })

  cpSync(join(TEMPLATES_DIR, o.template), o.dir, { recursive: true })
  for (const k of Object.keys(extras)) {
    const extra = join(TEMPLATES_DIR, `vite-${k}`)
    if (o[k] && existsSync(extra)) cpSync(extra, o.dir, { recursive: true })
  }
  if (t.welcome) {
    mkdirSync(join(o.dir, t.welcome, '..'), { recursive: true })
    cpSync(join(TEMPLATES_DIR, 'shared/Welcome.vue'), join(o.dir, t.welcome))
  }
  renameSync(join(o.dir, '_gitignore'), join(o.dir, '.gitignore'))

  const values = placeholders(o)
  const pattern = new RegExp(Object.keys(values).map((k) => k.replace(/[$]/g, '\\$&')).join('|'), 'g')
  for (const file of walk(o.dir)) {
    const base = file.split(/[\\/]/).pop()
    if (!TEXT.test(base)) continue
    const before = readFileSync(file, 'utf8')
    const after = before.replace(pattern, (m) => values[m])
    if (after !== before) writeFileSync(file, after)
  }

  if (o.pm === 'pnpm') {
    // pnpm runs dependencies' install scripts only when allowed; and our packages are often fresh off npm,
    // inside pnpm's release-age window
    // (Electron's binary comes from the template's own postinstall, `install-electron`: it has no install script since 45)
    const builds = ['esbuild', ...(o.template === 'nuxt' ? ['@parcel/watcher', 'vue-demi'] : [])]
    writeFileSync(
      join(o.dir, 'pnpm-workspace.yaml'),
      `allowBuilds:\n${builds.map((b) => `  '${b}': true`).join('\n')}\n\nminimumReleaseAgeExclude:\n  - '@m3ui-vue/*'\n`,
    )
  }

  return walk(o.dir).map((f) => relative(o.dir, f).split('\\').join('/'))
}
