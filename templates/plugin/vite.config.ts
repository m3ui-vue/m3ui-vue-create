import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// `vite build`: the plugin as a library (Vue and m3ui-vue stay the app's), its component styles in
// dist/style.css. `vite playground`: a page to try it, with the plugin straight from src/.
export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: { alias: { '__APP_NAME__': resolve(import.meta.dirname, 'src/index.ts') } },
  build: {
    lib: { entry: resolve(import.meta.dirname, 'src/index.ts'), formats: ['es'], fileName: 'index', cssFileName: 'style' },
    rollupOptions: { external: ['vue', /^@m3ui-vue\/m3ui-vue(\/|$)/] },
    cssCodeSplit: false,
    outDir: resolve(import.meta.dirname, 'dist'),
    emptyOutDir: true,
  },
})
