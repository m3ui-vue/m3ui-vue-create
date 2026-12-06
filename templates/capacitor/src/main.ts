import { createApp } from 'vue'
import { createM3UI } from '@m3ui-vue/m3ui-vue'
__LOCALE_IMPORT__import { createM3Capacitor } from '@m3ui-vue/capacitor'
import { installNativeHaptics } from '@m3ui-vue/capacitor/haptics'
import App from './App.vue'
import './style.css'

// Android's back button closes the surface on top (menu, dialog, sheet, drawer…) before going back, the system bars
// follow the theme, and the components' haptics use the phone's motor. In a browser it all does nothing.
// https://m3ui.dev/integrations/capacitor
installNativeHaptics()
createApp(App)
  .use(createM3UI(__M3UI_OPTIONS__))
  .use(createM3Capacitor())
  .mount('#app')
