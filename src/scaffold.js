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
  electron: { label: 'Electron', hint: 'desktop app with an M3 title bar (@m3ui-vue/electron)', welcome: 'src/renderer/components/Welcome.vue' },
  tauri: { label: 'Tauri', hint: 'small desktop app on Rust (@m3ui-vue/tauri)', welcome: 'src/components/Welcome.vue' },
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

/** The library's palettes (useColorPalette().palettes), purple being the default */
export const palettes = [
  'purple', 'indigo', 'navy', 'blue', 'cyan', 'teal', 'green', 'lime', 'olive', 'amber', 'sand', 'orange',
  'deep-orange', 'brown', 'red', 'coral', 'crimson', 'pink', 'violet', 'slate', 'graphite', 'charcoal', 'steel',
  'ash', 'iron', 'fog', 'pewter', 'smoke', 'stone', 'zinc', 'monochrome', 'rust', 'gold', 'emerald', 'turquoise',
  'cobalt', 'sapphire', 'amethyst', 'magenta', 'mauve',
]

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
    __ROUTER_DEP__: o.router ? `,\n    "vue-router": "${versions.__V_ROUTER__}"` : '',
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
 *   locale?: string, router?: boolean, pm?: 'pnpm' | 'npm' | 'yarn' | 'bun' }} options
 * @returns {string[]} the files written, relative to `dir`
 */
export function scaffold(options) {
  const o = { title: toTitle(options.name), palette: 'purple', locale: 'en', router: false, pm: 'npm', ...options }
  const t = templates[o.template]
  if (!t) throw new Error(`Unknown template '${o.template}' (${Object.keys(templates).join(', ')})`)
  if (o.template !== 'vite') o.router = false
  if (existsSync(o.dir) && readdirSync(o.dir).length) throw new Error(`${o.dir} isn't empty`)
  mkdirSync(o.dir, { recursive: true })

  cpSync(join(TEMPLATES_DIR, o.template), o.dir, { recursive: true })
  if (o.router) cpSync(join(TEMPLATES_DIR, 'vite-router'), o.dir, { recursive: true })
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
    const builds = ['esbuild', ...(o.template === 'electron' ? ['electron'] : []), ...(o.template === 'nuxt' ? ['@parcel/watcher', 'vue-demi'] : [])]
    writeFileSync(
      join(o.dir, 'pnpm-workspace.yaml'),
      `allowBuilds:\n${builds.map((b) => `  '${b}': true`).join('\n')}\n\nminimumReleaseAgeExclude:\n  - '@m3ui-vue/*'\n`,
    )
  }

  return walk(o.dir).map((f) => relative(o.dir, f).split('\\').join('/'))
}
