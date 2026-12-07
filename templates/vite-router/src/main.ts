import { createApp } from 'vue'
import { createM3UI } from '@m3ui-vue/m3ui-vue'
__PINIA_IMPORT____LOCALE_IMPORT__import App from './App.vue'
import { router } from './router'
import './style.css'

createApp(App)
  .use(router)
  .use(createM3UI(__M3UI_OPTIONS__))__PINIA_USE__
  .mount('#app')
