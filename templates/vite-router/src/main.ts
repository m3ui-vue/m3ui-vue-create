import { createApp } from 'vue'
import { createM3UI } from '@m3ui-vue/m3ui-vue'
__LOCALE_IMPORT__import App from './App.vue'
import { router } from './router'
import './style.css'

createApp(App)
  .use(router)
  .use(createM3UI(__M3UI_OPTIONS__))
  .mount('#app')
