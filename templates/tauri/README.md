# __APP_TITLE__

Tauri 2 + Vue 3 + Tailwind CSS v4 + [m3ui-vue](https://m3ui.dev) with [`@m3ui-vue/tauri`](https://m3ui.dev/integrations/tauri) (M3 title bar and window controls), made with `@m3ui-vue/create`.

Needs Rust and Tauri's system dependencies: https://tauri.app/start/prerequisites/

```sh
__PM__ install
__PM__ __RUN__dev      # builds the Rust side and opens the app, reloading as you edit
__PM__ __RUN__build    # installers in src-tauri/target/release/bundle
```

- `src/App.vue`: start here. It's `@m3ui-vue/tauri`'s playground: the title bar's options (controls switched live), theme and palette, `useTauriWindow()`.
- `src/SplashScreen.vue`: the in-app launch screen (MSplash) after the bootsplash; close it once your first data is in.
- `src-tauri/src/main.rs`: the bootsplash, with a pretend start to replace with your own.
- `src-tauri/tauri.conf.json`: the window; `src-tauri/capabilities/default.json`: what the page may call.
