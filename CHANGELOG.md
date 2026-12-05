# Changelog

All notable changes to `@m3ui-vue/create` are documented here.
This project adheres to [Semantic Versioning](https://semver.org/).

---

## [0.1.1] - 2026-12-05

### Changed
- Bambo has more to say: new greetings, a few lines for each template, palette and package manager, and three goodbyes in every language, picked at random

## [0.1.0] - 2026-12-05

### Added
- `pnpm create @m3ui-vue` (also `npm create @m3ui-vue@latest`, `yarn create @m3ui-vue`, `bun create @m3ui-vue`): asks for a name, a template, a palette, the language of the built-in text and, for Vue + Vite, Vue Router, and the package manager (pnpm, npm, yarn or bun, the one it was run with picked); installs the dependencies if wanted. Every choice also takes a flag (`--template`, `--palette`, `--locale`, `--router`, `--pm`, `--install`, `--yes`)
- Templates: `vite` (Vue + Vite, optional Vue Router), `nuxt` (`@m3ui-vue/nuxt`), `electron` (`@m3ui-vue/electron`, electron-vite), `tauri` (`@m3ui-vue/tauri` + `tauri-plugin-m3ui`), `plugin` (a package of components made with `@m3ui-vue/m3ui-vue/kit`, with a playground)
- Bambo, a little M3 shape that spins while it talks, greets you, reacts to each answer (taking the palette's color once picked) and says goodbye in your app's language; the palette list shows each palette's color (plain text without a color terminal, in CI or with NO_COLOR)
- The apps start on a welcome page: an animated expressive shape, palette swatches and any-color picker, light/dark/auto, confetti, and pointers to the docs. Fonts (Roboto, Material Symbols) are served by the app itself, so desktop apps work offline
