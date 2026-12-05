import { defineM3Plugin } from '@m3ui-vue/m3ui-vue/kit'
import MHelloCard from './MHelloCard.vue'

export { MHelloCard }
export { messages } from './locale'

/**
 * `app.use(plugin)` or `createM3UI({ plugins: [plugin] })`: registers the plugin's colors (harmonized with the
 * app's palette) and its components globally.
 */
export default defineM3Plugin({
  name: '__APP_NAME__',
  colors: { hello: '#0077b6' },
  install(app) {
    app.component('MHelloCard', MHelloCard)
  },
})
