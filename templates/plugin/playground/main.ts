import { createApp, ref } from 'vue'
import { createM3UI } from '@m3ui-vue/m3ui-vue'
import { esLocale } from '@m3ui-vue/m3ui-vue/locales'
import hello from '__APP_NAME__'
import App from './App.vue'
import './style.css'

// The language is a ref so the playground can switch it live
export const locale = ref<Record<string, unknown>>({})
export const spanish = esLocale

createApp(App)
  .use(createM3UI({ locale, plugins: [hello] }))
  .mount('#app')
