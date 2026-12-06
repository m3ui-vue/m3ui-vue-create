# __APP_TITLE__

Vue 3 + Vite + Tailwind CSS v4 + [m3ui-vue](https://m3ui.dev) on [Capacitor](https://capacitorjs.com) (Android and
iOS), made with `@m3ui-vue/create`.

```sh
__PM__ install
__PM__ __RUN__dev        # in the browser: http://localhost:5173

npx cap add android      # once: makes android/ (needs Android Studio)
npx cap add ios          # once: makes ios/ (needs a Mac with Xcode)
__PM__ __RUN__android    # build, copy to android/ and open Android Studio
__PM__ __RUN__ios        # the same for Xcode
```

- `src/App.vue`: start here. `src/components/Welcome.vue` is the starter page; delete it when you're ready.
  `MSplash` there continues the native splash until your first data has loaded.
- `src/main.ts`: `createM3UI()` options (palette, locale, seed color…) and `createM3Capacitor()` (the back button,
  system bars, haptics): https://m3ui.dev/integrations/capacitor
- `capacitor.config.json`: the app id and name (change `appId` before the first `cap add`).
- Components: https://m3ui.dev/components/buttons
