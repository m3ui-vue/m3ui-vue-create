# __APP_NAME__

An [m3ui-vue](https://m3ui.dev) plugin: components that follow the app's theme, palette, language and reading direction like the library's own. Made with `@m3ui-vue/create`; see [Plugins](https://m3ui.dev/getting-started/plugins).

```sh
__PM__ install
__PM__ __RUN__dev      # the playground: theme, palettes, language and RTL switches
__PM__ __RUN__build    # dist/ (JS, types, style.css)
```

## Using it in an app

```sh
npm i __APP_NAME__
```

```css
/* the app's CSS, after m3ui-vue's own imports */
@import '__APP_NAME__/theme';
@import '__APP_NAME__/styles';
```

```ts
import hello from '__APP_NAME__'

app.use(createM3UI({ plugins: [hello] }))
```

With Nuxt: `m3ui: { plugins: ['__APP_NAME__'] }` (the `m3ui` field of package.json tells the module what to auto-import).

## Publishing

- Keep the `m3ui-vue-plugin` keyword: it's how people find plugins on npm.
- `src/`: components built with `@m3ui-vue/m3ui-vue/kit`. List new components and composables in package.json's `m3ui` field.
- `theme.css`: one `@theme` block per color you register in `defineM3Plugin({ colors })`.
- Want it listed on m3ui.dev? Open a pull request adding it to the community page.
