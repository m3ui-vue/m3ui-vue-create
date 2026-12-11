# Changelog

All notable changes to `@m3ui-vue/create` are documented here.
This project adheres to [Semantic Versioning](https://semver.org/).

---

## [0.4.0] - 2026-12-11

### Changed

- Templates on `@m3ui-vue/m3ui-vue` 2.0, `@m3ui-vue/nuxt` 0.11, `@m3ui-vue/electron` 0.6, `@m3ui-vue/capacitor` 0.3 and
  `@m3ui-vue/tauri` / `tauri-plugin-m3ui` 0.4

## [0.3.0] - 2026-12-06

### Added

- Vue + Vite asks for extras together (space to pick): Vue Router, Pinia (with an example store), VueUse and Vitest
  (with a first test and a `test` script). As flags: `--router`, `--pinia`, `--vueuse`, `--vitest`, and `--no-…` to
  skip one without being asked (Node 22.4+)
- Bambo has a lot more to say: a word about what the project's name hints at (a blog, a shop, a game, a chat, recipes,
  over thirty kinds), the palette's own color, the extras picked, and more greetings, reactions and goodbyes. He now
  also reacts to a name given on the command line

### Changed

- The next steps come last, after Bambo's goodbye, instead of scrolling up above it
- Templates install m3ui-vue ^1.18.0, `@m3ui-vue/electron` ^0.5.0 and `@m3ui-vue/tauri` ^0.3.0 (crate 0.3): eight
  bootsplash presets

- **The `electron` and `tauri` templates start as their package's playground**: the bootsplash with pretend boot steps
  (replace them with your own), then an in-page MSplash and an app showing the title bar, window controls, palette and
  theme. The welcome screen of the other templates isn't added to them

## [0.2.0] - 2026-12-06

### Added
- `capacitor` template: an Android and iOS app on Capacitor 9 with `@m3ui-vue/capacitor` (Android's back button closing the surface on top, system bars following the theme, native haptics), `MSplash` taking over from the native splash, `viewport-fit=cover`, and `android`/`ios` scripts that build, sync and open the native project

### Changed
- The Electron and Tauri templates start with the new bootsplash: a Material launch window with a loading bar, in the app's theme from the second launch on, that shows the app's window once it's ready
- Templates on m3ui-vue 1.17.1, `@m3ui-vue/electron` 0.4.0, `@m3ui-vue/tauri` and `tauri-plugin-m3ui` 0.2.0

## [0.1.1] - 2026-12-05

### Changed
- Bambo has more to say: new greetings, a few lines for each template, palette and package manager, and three goodbyes in every language, picked at random

## [0.1.0] - 2026-12-05

### Added
- `pnpm create @m3ui-vue` (also `npm create @m3ui-vue@latest`, `yarn create @m3ui-vue`, `bun create @m3ui-vue`): asks for a name, a template, a palette, the language of the built-in text and, for Vue + Vite, Vue Router, and the package manager (pnpm, npm, yarn or bun, the one it was run with picked); installs the dependencies if wanted. Every choice also takes a flag (`--template`, `--palette`, `--locale`, `--router`, `--pm`, `--install`, `--yes`)
- Templates: `vite` (Vue + Vite, optional Vue Router), `nuxt` (`@m3ui-vue/nuxt`), `electron` (`@m3ui-vue/electron`, electron-vite), `tauri` (`@m3ui-vue/tauri` + `tauri-plugin-m3ui`), `plugin` (a package of components made with `@m3ui-vue/m3ui-vue/kit`, with a playground)
- Bambo, a little M3 shape that spins while it talks, greets you, reacts to each answer (taking the palette's color once picked) and says goodbye in your app's language; the palette list shows each palette's color (plain text without a color terminal, in CI or with NO_COLOR)
- The apps start on a welcome page: an animated expressive shape, palette swatches and any-color picker, light/dark/auto, confetti, and pointers to the docs. Fonts (Roboto, Material Symbols) are served by the app itself, so desktop apps work offline
