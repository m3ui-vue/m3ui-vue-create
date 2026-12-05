import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@m3ui-vue/nuxt'],
  css: ['~/assets/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      title: '__APP_TITLE__',
      htmlAttrs: { lang: '__HTML_LANG__' },
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
  // m3ui-vue: components and composables are auto-imported (useM3Theme, useM3ColorPalette…); the theme, palette
  // and contrast live in cookies so the server renders the user's choice. https://m3ui.dev/getting-started/nuxt
  m3ui: __NUXT_M3UI__,
  compatibilityDate: 'latest',
  devtools: { enabled: true },
})
