import { join } from 'node:path'
import { app, BrowserWindow } from 'electron'
import { createSplash, m3WindowOptions, setupM3Window, type M3WindowOptions } from '@m3ui-vue/electron/main'

// The window's chrome: 'native' keeps the system's buttons (colored to match the app, with Windows 11's snap
// layouts), 'custom' draws M3 buttons. https://m3ui.dev/integrations/electron
const m3: M3WindowOptions = {
  controls: 'native',
  rememberBounds: true, // reopens where it was closed, at that size
  externalLinks: true, // links to other sites open in the browser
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

app.whenReady().then(async () => {
  // A Material launch window while the app loads, in your theme from the second launch on; it shows the app's window
  // once that's ready. Presets, a set duration, the bar from the page: https://m3ui.dev/integrations/electron/bootsplash
  const splash = createSplash({ title: '__APP_TITLE__', footer: `v${app.getVersion()}` })
  await splash.handoff(createWindow())
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length > 0) return
    const win = createWindow()
    win.once('ready-to-show', () => win.show())
  })
})
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
