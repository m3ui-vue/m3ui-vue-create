// The terminal look: "Bambo", a little M3 expressive shape (a scalloped cookie) that spins while it talks,
// drawn with half blocks in true color. Falls back to plain text without a TTY, in CI, or with NO_COLOR.

const out = process.stdout
export const fancy = !!out.isTTY && !process.env.CI && !process.env.NO_COLOR && process.env.TERM !== 'dumb'
const truecolor = fancy && (out.hasColors?.(2 ** 24) ?? true)

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const fg = ([r, g, b]) => (truecolor ? `\x1b[38;2;${r};${g};${b}m` : '')
const bg = ([r, g, b]) => (truecolor ? `\x1b[48;2;${r};${g};${b}m` : '')
const RESET = '\x1b[0m'
const luminance = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255

export const bold = (s) => (fancy ? `\x1b[1m${s}\x1b[22m` : s)
export const dim = (s) => (fancy ? `\x1b[2m${s}\x1b[22m` : s)
export const paint = (color, s) => (truecolor ? `${fg(hex(color))}${s}\x1b[39m` : s)

/** The palette's seed lifted enough to read on dark and light terminals alike */
export function tint(seed, amount = 0.3) {
  const c = mix(hex(seed), [255, 255, 255], amount)
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('')
}

/** A dot in the palette's color, for the palette list */
export const swatch = (seed) => (truecolor ? paint(tint(seed, 0.2), '●') : '•')

const BIG = 26 // pixels across (= columns); rows of text are two pixels tall
const SMALL = 12

/**
 * Bambo's pixels: `phase` turns the scallops, `open` how open the eyes are (1 open, 0 shut), `smile` curves the mouth.
 * Returns a function (x, y) → 'body' | 'face' | null, for a `size`×`size` grid.
 */
export function moPixels(size, phase, { open = 1, smile = true } = {}) {
  const k = size / 18 // the face is drawn on an 18px grid
  const small = size < 16 // features a pixel thick would vanish: draw them bolder
  return (x, y) => {
    const dx = (x + 0.5 - size / 2) / k
    const dy = (y + 0.5 - size / 2) / k
    const r = Math.hypot(dx, dy)
    const a = Math.atan2(dy, dx)
    // Cookie9Sided-like outline: a circle with nine soft scallops
    if (r > 8 + (small ? 0.6 : 0.75) * Math.cos(9 * a + phase)) return null
    const ew = small ? 1.6 : 1.1
    // The lid comes down to the eye's lower edge: shut, nothing of the eye is left
    const bottom = -0.2
    const top = bottom - 3.2 * open
    const eye = (ex) => Math.abs(dx - ex) < ew && dy > top && dy < bottom
    if (eye(-2.8) || eye(2.8)) return 'face'
    const curve = 1.4 - 0.12 * dx * dx
    if (smile && Math.abs(dx) < 3 && dy > curve + 1.2 && dy < curve + (small ? 3.2 : 2.3)) return 'face'
    return 'body'
  }
}

function frame(color, phase, opts = {}, size = BIG) {
  const body = hex(tint(color, 0.25))
  const face = luminance(body) > 0.55 ? mix(body, [0, 0, 0], 0.75) : mix(body, [255, 255, 255], 0.85)
  const at = moPixels(size, phase, opts)
  const px = (x, y) => ({ body, face })[at(x, y)] ?? null
  const lines = []
  for (let y = 0; y < size; y += 2) {
    let line = ''
    for (let x = 0; x < size; x++) {
      const top = px(x, y)
      const bottom = px(x, y + 1)
      if (!top && !bottom) line += ' '
      else if (!top) line += fg(bottom) + '▄' + RESET
      else if (!bottom) line += fg(top) + '▀' + RESET
      else line += fg(top) + bg(bottom) + '▀' + RESET
    }
    lines.push(line)
  }
  return lines
}

/**
 * A small Bambo between two questions, in the clack guide line, reacting to the answer: a short spin while the
 * line types out, then a blink. Prints nothing without a fancy terminal.
 */
export async function react(color, message) {
  if (!fancy) return
  const rows = SMALL / 2
  const bar = dim('│')
  const render = (phase, typed, opts) =>
    frame(color, phase, opts, SMALL)
      .map((l, i) => `${bar}  ${l}${i === 2 ? `  ${typed}` : ''}`)
      .join('\n')
  process.once('exit', showCursor)
  out.write('\x1b[?25l')
  const draw = (s, first) => out.write((first ? '' : `\x1b[${rows - 1}A\r`) + s.split('\n').map((l) => l + '\x1b[K').join('\n'))
  const chars = [...message]
  const steps = Math.max(chars.length, 16)
  let phase = 0
  for (let i = 0; i <= steps; i++) {
    phase += 0.35 * (1 - i / steps) + 0.02
    draw(render(phase, chars.slice(0, Math.round((i / steps) * chars.length)).join('')), i === 0)
    await sleep(22)
  }
  await blinkOnce((open) => draw(render(phase, message, { open }), false))
  out.write('\n')
  showCursor()
}

/**
 * A whole blink, sprite style: a pause, then the lid steps down in a few held frames until the eye is gone,
 * stays shut a moment, and steps back up (stepped on purpose: Bambo is pixel art)
 */
async function blinkOnce(draw) {
  await sleep(380)
  for (const open of [0.6, 0.25, 0]) {
    draw(open)
    await sleep(85)
  }
  await sleep(170)
  for (const open of [0.25, 0.6, 1]) {
    draw(open)
    await sleep(95)
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const showCursor = () => out.write('\x1b[?25h')

/**
 * Bambo says `title` (bold) and `message`, typed out while the shape spins, then settles with a blink.
 * Without a fancy terminal it just prints the two lines.
 */
export async function say(color, title, message) {
  if (!fancy) {
    console.log(`\n${title}\n${message}\n`)
    return
  }
  const rows = BIG / 2
  const textRow = Math.floor(rows / 2) - 1
  const render = (phase, typed, opts) => {
    const shape = frame(color, phase, opts)
    return shape
      .map((l, i) => {
        if (i === textRow) return `  ${l}   ${bold(paint(tint(color, 0.15), title))}`
        if (i === textRow + 1) return `  ${l}   ${typed}`
        return `  ${l}`
      })
      .join('\n')
  }
  process.once('exit', showCursor)
  out.write('\x1b[?25l\n')
  const draw = (s, first) => out.write((first ? '' : `\x1b[${rows - 1}A\r`) + s.split('\n').map((l) => l + '\x1b[K').join('\n'))
  const chars = [...message]
  const steps = Math.max(chars.length, 24)
  let phase = 0
  for (let i = 0; i <= steps; i++) {
    const n = Math.round((i / steps) * chars.length)
    // The spin eases out as the sentence ends, like a spring settling
    phase += 0.45 * (1 - i / steps) + 0.03
    draw(render(phase, chars.slice(0, n).join(''), { smile: true }), i === 0)
    await sleep(28)
  }
  await blinkOnce((open) => draw(render(phase, message, { open }), false))
  out.write('\n\n')
  showCursor()
}

const pick = (list) => (Array.isArray(list) ? list[Math.floor(Math.random() * list.length)] : list)

const greetings = [
  "Let's make something expressive.",
  'Fresh shapes, springy motion, your colors.',
  'Material 3, ready when you are.',
  "A few questions and you're building.",
  "I'm a cookie with nine bumps. Let's build.",
  'New project? I love new projects.',
  'Grab a coffee, this takes a minute.',
  'Springs tuned, palettes mixed. Ready?',
  "Let's give your idea some nice corners.",
  "Tell me what you're making.",
]
export const greeting = () => pick(greetings)

/** Bambo's goodbye in the language picked for the app (one picked at random) */
export const farewell = {
  en: ['All set. Go make it yours!', "Done! Can't wait to see it.", 'Ready. Have fun out there!'],
  es: ['¡Listo! A hacerlo tuyo.', '¡Ya está! Quiero ver qué armás.', 'Todo listo. ¡A divertirse!'],
  pt: ['Tudo pronto. Agora é com você!', 'Pronto! Quero ver o que vai sair.', 'Tudo certo. Divirta-se!'],
  fr: ["C'est prêt. À vous de jouer !", "Terminé ! J'ai hâte de voir ça.", 'Tout est prêt. Amusez-vous !'],
  de: ['Fertig. Mach es zu deinem!', 'Erledigt! Bin gespannt, was draus wird.', 'Alles bereit. Viel Spaß!'],
  pl: ['Gotowe. Teraz twoja kolej!', 'Zrobione! Nie mogę się doczekać.', 'Wszystko gotowe. Baw się dobrze!'],
  ja: ['準備完了。自分らしく作ろう！', 'できた！完成が楽しみ。', '準備OK。楽しんでね！'],
  zh: ['准备好了，开始创作吧！', '完成！期待你的作品。', '一切就绪，玩得开心！'],
  ko: ['준비 완료. 마음껏 만들어 보세요!', '다 됐어요! 결과가 기대돼요.', '모두 준비됐어요. 즐겁게 만들어요!'],
  ar: ['كل شيء جاهز. اجعله لك!', 'تم! متشوق لرؤية ما ستصنعه.', 'جاهز. استمتع!'],
}
export const goodbye = (locale) => pick(farewell[locale] ?? farewell.en)

/** What Bambo says after each answer */
export const reactions = {
  name: (title) =>
    pick([
      `${title}. Love the name.`,
      `${title}? Sounds like a hit.`,
      `Hello, ${title}.`,
      `${title}. I can see it on a home screen already.`,
      `${title}: short, sweet, memorable.`,
    ]),
  template: (t) =>
    pick(
      {
        vite: ['Vite it is: instant starts, instant reloads.', 'Vite! Save a file, see it right away.', 'Plain Vue and Vite. Classic, and fast.'],
        nuxt: ['Nuxt! Themed right from the first paint.', 'Nuxt: server rendered, and no flash of the wrong theme.', 'Nuxt it is. I brought auto-imports.'],
        electron: ["A desktop app! I'll bring the title bar.", 'Electron: windows, menus, the works.', 'Desktop! Menus and title bar in Material 3.'],
        tauri: ['Tauri: tiny apps with Rust underneath. Fancy.', 'Tauri! Small download, native window.', 'Rust and Vue together. Bold choice.'],
        capacitor: ['A phone app! The back button is on me.', 'Capacitor: Android and iOS from one codebase.', 'Mobile! Splash, haptics and system bars, sorted.'],
        plugin: ['A plugin! Others get to build with it too.', 'A plugin: the theme, palettes and languages come for free.', 'Making something to share? Love it.'],
      }[t],
    ),
  palette: (label) =>
    pick([
      `${label} suits me.`,
      `Ooh, ${label}. Good taste.`,
      `${label}! I feel brand new.`,
      `${label} it is. Dark mode included.`,
      `${label}. Every component follows along.`,
    ]),
  locale: {
    en: ['English it is.', 'English: every label, date and number.'],
    es: ['¡Hola! Todo en español.', 'Español: fechas, números y textos.'],
    pt: ['Olá! Tudo em português.', 'Português: datas, números e textos.'],
    fr: ['Bonjour ! Tout en français.', 'Français : dates, nombres et textes.'],
    de: ['Hallo! Alles auf Deutsch.', 'Deutsch: Daten, Zahlen und Texte.'],
    pl: ['Cześć! Wszystko po polsku.', 'Polski: daty, liczby i teksty.'],
    ja: ['こんにちは！日本語でいきましょう。', '日本語：日付も数字も。'],
    zh: ['你好！一切都用中文。', '中文：日期、数字和文字。'],
    ko: ['안녕하세요! 모두 한국어로.', '한국어: 날짜, 숫자, 텍스트까지.'],
    ar: ['مرحبًا! ومن اليمين إلى اليسار.', 'العربية: والواجهة من اليمين إلى اليسار.'],
  },
  pm: (pm) =>
    pick(
      {
        pnpm: ['pnpm: quick, and easy on the disk.', 'pnpm! My favorite, honestly.', 'pnpm it is. Tidy node_modules.'],
        npm: ['npm: the classic. Never lets you down.', 'Good old npm.', 'npm it is. Works everywhere.'],
        yarn: ['yarn it is. Knit away.', 'yarn! Cozy.', 'yarn: still spinning.'],
        bun: ['bun! Speedy and warm from the oven.', 'bun: fresh out of the oven.', 'bun it is. Zoom.'],
      }[pm],
    ),
  router: (yes) =>
    pick(
      yes
        ? ['Two pages and a navigation bar, coming up.', 'Routes! Home and About to start.']
        : ['One page to start. Routes can come later.', 'Keeping it simple. Nice.'],
    ),
}
export const localeReaction = (locale) => pick(reactions.locale[locale] ?? reactions.locale.en)
