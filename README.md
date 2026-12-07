# @m3ui-vue/create

Start an app with [m3ui-vue](https://m3ui.dev) (Material 3 for Vue 3 + Tailwind CSS v4), or a plugin for it.

```sh
pnpm create @m3ui-vue
# or: npm create @m3ui-vue@latest · yarn create @m3ui-vue · bun create @m3ui-vue
```

It asks for a name, a template, a palette, the language of the built-in text, (for Vue + Vite) any extras (Vue Router, Pinia, VueUse, Vitest) and the package manager (pnpm, npm, yarn or bun; the one you ran it with comes picked), then installs the dependencies if you want.

| Template | What you get |
|---|---|
| `vite` | Vue 3 + Vite + TypeScript; optional Vue Router (two pages and a navigation bar), Pinia (with an example store), VueUse and Vitest (with a first test) |
| `nuxt` | Nuxt with [`@m3ui-vue/nuxt`](https://m3ui.dev/getting-started/nuxt): server rendering, auto-imports, the user's theme from the first paint |
| `electron` | Electron + electron-vite with [`@m3ui-vue/electron`](https://m3ui.dev/integrations/electron): M3 title bar, window controls, menus |
| `tauri` | Tauri 2 with [`@m3ui-vue/tauri`](https://m3ui.dev/integrations/tauri) (needs [Rust](https://tauri.app/start/prerequisites/)) |
| `capacitor` | An Android and iOS app on Capacitor 9 with [`@m3ui-vue/capacitor`](https://m3ui.dev/integrations/capacitor): the back button, system bars, haptics, and MSplash taking over from the native splash |
| `plugin` | A package of your own components made with the [plugin kit](https://m3ui.dev/getting-started/plugins), with a playground |

The web and mobile apps start on a welcome page that shows the theme at work: palettes, any color as a seed, light and dark. The desktop ones (`electron`, `tauri`) start as their package's playground: the bootsplash with a pretend start, an MSplash after it, and the title bar's options to try.

## Without questions

```sh
pnpm create @m3ui-vue my-app --template vite --palette teal --locale es --router --pinia --vitest --pm pnpm --install
pnpm create @m3ui-vue my-app -y          # defaults: vite, purple, English
```

`--palette` takes any of the 40 palettes (`purple`, `teal`, `coral`, `sapphire`…), `--locale` one of `en es pt fr de pl ja zh ko ar` (`ar` also sets right to left). `--router`, `--pinia`, `--vueuse` and `--vitest` add those to the `vite` template (`--no-pinia` and the like skip the question, on Node 22.4+); any you don't give are asked together.

## License

MIT
