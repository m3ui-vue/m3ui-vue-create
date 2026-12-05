import { exposeM3UI } from '@m3ui-vue/electron/preload'

// What MTitleBar and useElectronWindow() call in the main process, exposed safely to the page
exposeM3UI()
