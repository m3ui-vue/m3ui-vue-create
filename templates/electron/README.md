# __APP_TITLE__

Electron + Vue 3 + Tailwind CSS v4 + [m3ui-vue](https://m3ui.dev) with [`@m3ui-vue/electron`](https://m3ui.dev/integrations/electron) (M3 title bar, window controls, menus), made with `@m3ui-vue/create`.

```sh
__PM__ install
__PM__ __RUN__dev      # opens the app, reloading as you edit
__PM__ __RUN__build    # type-check and build to out/
```

- `src/renderer/App.vue`: start here. `src/renderer/components/Welcome.vue` is the starter page.
- `src/main/index.ts`: the window (`controls: 'native' | 'custom'`, remembered bounds, external links).
- To ship installers, add a packager such as electron-builder or Electron Forge.
