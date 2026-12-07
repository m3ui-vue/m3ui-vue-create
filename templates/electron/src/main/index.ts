import { join } from 'node:path'
import { app, BrowserWindow } from 'electron'
import { createSplash, m3WindowOptions, setupM3Window, type M3WindowOptions } from '@m3ui-vue/electron/main'

// The window's chrome: 'native' keeps the system's buttons (colored to match the app, with Windows 11's snap
// layouts), 'custom' draws M3 buttons or traffic lights. https://m3ui.dev/integrations/electron
const m3: M3WindowOptions = {
  controls: 'native',
  rememberBounds: true, // reopens where it was closed, at that size (and maximized if it was)
  externalLinks: true, // links to other sites open in the browser
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

// A Material launch window while the app starts, in your theme from the second launch on; it hands over to the app's
// window once that's ready. Presets, a set duration, the bar from the page: https://m3ui.dev/integrations/electron/bootsplash
async function start() {
  const splash = createSplash({ title: '__APP_TITLE__', status: 'Starting…', footer: `v${app.getVersion()}` })
  // A pretend start, to see the bar move: put your real startup work here (settings, a database, a login check)
  const steps: [number, string][] = [[0.15, 'Reading settings…'], [0.4, 'Loading your workspace…'], [0.75, 'Syncing projects…'], [1, 'Ready']]
  for (const [value, status] of steps) {
    await wait(450)
    splash.progress(value, status)
  }
  await splash.handoff(createWindow())
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 760,
    minWidth: 480,
    minHeight: 360,
    show: false,
    ...m3WindowOptions(m3),
    webPreferences: { preload: join(import.meta.dirname, '../preload/index.mjs'), sandbox: false },
  })
  setupM3Window(win, m3)
  if (process.env.ELECTRON_RENDERER_URL) win.loadURL(process.env.ELECTRON_RENDERER_URL)
  else win.loadFile(join(import.meta.dirname, '../renderer/index.html'))
  return win
}

app.whenReady().then(() => {
  void start()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length > 0) return
    const win = createWindow()
    win.once('ready-to-show', () => win.show())
  })
})
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
