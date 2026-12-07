// pnpm create @m3ui-vue [dir] [--template vite|nuxt|electron|tauri|capacitor|plugin] [--palette <id>] [--locale <id>]
//   [--router] [--pinia] [--vueuse] [--vitest] [--install] [--yes]
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { basename, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import * as p from '@clack/prompts'
import { extras, locales, paletteInfo, palettes, scaffold, templates, toPackageName, toTitle } from './scaffold.js'
import { bold, dim, goodbye, greeting, localeReaction, paint, react, reactions, say, swatch, tint } from './ui.js'

const { values: args, positionals } = parseArgs({
  allowPositionals: true,
  allowNegative: true, // --no-router and the like (Node 22.4+)
  options: {
    template: { type: 'string', short: 't' },
    palette: { type: 'string' },
    locale: { type: 'string' },
    router: { type: 'boolean' },
    pinia: { type: 'boolean' },
    vueuse: { type: 'boolean' },
    vitest: { type: 'boolean' },
    install: { type: 'boolean' },
    pm: { type: 'string' },
    yes: { type: 'boolean', short: 'y' },
    help: { type: 'boolean', short: 'h' },
  },
})

if (args.help) {
  console.log(`Create an app (or a plugin) with m3ui-vue, Material 3 for Vue.

Usage: pnpm create @m3ui-vue [dir] [options]   (npm create @m3ui-vue@latest, yarn create @m3ui-vue, bun create @m3ui-vue)

  -t, --template  ${Object.keys(templates).join(' | ')}
      --palette   ${palettes.slice(0, 8).join(', ')}… (40 in all)
      --locale    ${Object.keys(locales).join(', ')}
      --router    add Vue Router (vite template)
      --pinia     add Pinia (vite template)
      --vueuse    add VueUse (vite template)
      --vitest    add Vitest (vite template)
      --pm        pnpm | npm | yarn | bun (default: the one running this)
      --install   install dependencies afterwards
  -y, --yes       take the defaults for anything not given`)
  process.exit(0)
}

const PMS = ['pnpm', 'npm', 'yarn', 'bun']

/** The package manager this was run with (npm_config_user_agent: "pnpm/10.0.0 npm/? node/…") */
function detectPm() {
  const agent = process.env.npm_config_user_agent ?? ''
  for (const pm of ['pnpm', 'yarn', 'bun']) if (agent.startsWith(pm)) return pm
  return 'npm'
}

const cancelled = (v) => {
  if (p.isCancel(v)) {
    p.cancel('Cancelled')
    process.exit(1)
  }
  return v
}

async function main() {
  const detected = detectPm()
  const yes = !!args.yes
  await say(paletteInfo.purple.seed, 'Hi, I\'m Bambo from m3ui-vue', greeting())
  p.intro(`${bold('m3ui-vue')} ${dim('· Material 3 for Vue')}`)

  let bambo = paletteInfo.purple.seed // Bambo's color: the palette once picked
  let dir = positionals[0]
  if (!dir) {
    dir = yes
      ? 'm3ui-app'
      : cancelled(
          await p.text({
            message: 'Project name',
            placeholder: 'm3ui-app',
            defaultValue: 'm3ui-app',
            validate: (v) => (v && !toPackageName(v) ? 'Use letters, digits and dashes' : undefined),
          }),
        )
  }
  const target = resolve(dir)
  if (existsSync(target) && readdirSync(target).length) {
    p.cancel(`${dir} already exists and isn't empty`)
    process.exit(1)
  }
  const name = toPackageName(basename(target))
  if (!yes) await react(bambo, reactions.name(toTitle(name), name))

  const template =
    args.template ??
    (yes
      ? 'vite'
      : cancelled(
          await p.select({
            message: 'What are you making?',
            options: Object.entries(templates).map(([value, t]) => ({ value, label: t.label, hint: t.hint })),
          }),
        ))
  if (!templates[template]) {
    p.cancel(`Unknown template '${template}'`)
    process.exit(1)
  }
  if (!args.template && !yes) await react(bambo, reactions.template(template))

  const app = template !== 'plugin'
  const palette =
    args.palette ??
    (yes || !app
      ? 'purple'
      : cancelled(
          await p.select({
            message: 'Palette (switchable at runtime; any color works too)',
            initialValue: 'purple',
            maxItems: 10,
            options: palettes.map((id) => ({ value: id, label: `${swatch(paletteInfo[id].seed)} ${paletteInfo[id].label}` })),
          }),
        ))
  if (!palettes.includes(palette)) {
    p.cancel(`Unknown palette '${palette}'`)
    process.exit(1)
  }
  bambo = paletteInfo[palette].seed
  if (!args.palette && !yes && app) await react(bambo, reactions.palette(paletteInfo[palette].label, palette))

  const locale =
    args.locale ??
    (yes || !app
      ? 'en'
      : cancelled(
          await p.select({
            message: 'Language of the built-in text',
            initialValue: 'en',
            maxItems: 10,
            options: Object.entries(locales).map(([value, l]) => ({ value, label: l.label })),
          }),
        ))
  if (!locales[locale]) {
    p.cancel(`Unknown locale '${locale}'`)
    process.exit(1)
  }
  if (!args.locale && !yes && app) await react(bambo, localeReaction(locale))

  // The vite template's extras: the ones given as flags are taken as they are, the rest asked together
  const picked = {}
  if (template === 'vite') {
    const ask = Object.keys(extras).filter((k) => args[k] === undefined)
    const chosen =
      yes || !ask.length
        ? []
        : cancelled(
            await p.multiselect({
              message: `Add anything? ${dim('(space to pick, enter to go on)')}`,
              required: false,
              options: ask.map((value) => ({ value, label: extras[value].label, hint: extras[value].hint })),
            }),
          )
    for (const k of Object.keys(extras)) picked[k] = args[k] ?? chosen.includes(k)
    if (ask.length && !yes) await react(bambo, reactions.extras(chosen))
  }

  const pm =
    args.pm ??
    (yes
      ? detected
      : cancelled(
          await p.select({
            message: 'Package manager',
            initialValue: detected,
            options: PMS.map((value) => ({ value, label: value, hint: value === detected ? 'running this' : undefined })),
          }),
        ))
  if (!PMS.includes(pm)) {
    p.cancel(`Unknown package manager '${pm}' (${PMS.join(', ')})`)
    process.exit(1)
  }
  if (!args.pm && !yes) await react(bambo, reactions.pm(pm))

  const install = args.install ?? (yes ? false : cancelled(await p.confirm({ message: `Install dependencies with ${pm}?`, initialValue: true })))

  const s = p.spinner()
  s.start('Creating the project')
  scaffold({ dir: target, name, title: toTitle(name), template, palette, locale, ...picked, pm })
  s.stop(`Created ${relative(process.cwd(), target) || '.'}`)

  if (install) {
    s.start(`Installing with ${pm}`)
    const r = spawnSync(pm, ['install'], { cwd: target, stdio: 'ignore', shell: process.platform === 'win32' })
    if (r.status === 0) s.stop('Installed')
    else s.stop(`${pm} install failed: run it yourself`, 1)
  }

  const run = pm === 'npm' ? 'npm run' : pm
  const steps = [`cd ${relative(process.cwd(), target) || '.'}`, ...(install ? [] : [`${pm} install`]), `${run} dev`]
  if (picked.vitest) steps.push(`${run} test`)
  if (template === 'tauri') steps.unshift('# Tauri needs Rust: https://tauri.app/start/prerequisites/')
  if (template === 'capacitor') steps.push(`# On a phone: npx cap add android, then ${run} android`)
  const accent = tint(paletteInfo[palette].seed, 0.3)
  // Bambo says goodbye first: the steps to run come last, where the terminal leaves the eye (and the prompt)
  await say(paletteInfo[palette].seed, toTitle(name), goodbye(locale))
  p.note(steps.map((l) => (l.startsWith('#') ? dim(l) : paint(accent, l))).join('\n'), 'Next')
  p.outro(template === 'plugin' ? `Plugin guide: ${paint(accent, 'https://m3ui.dev/getting-started/plugins')}` : `Docs: ${paint(accent, 'https://m3ui.dev')}`)
}

main().catch((e) => {
  p.cancel(e instanceof Error ? e.message : String(e))
  process.exit(1)
})
