// The plugin's built-in text. English is the fallback; add languages as keys (BCP-47: 'pt', 'pt-BR'…). Apps can
// change any string, or add a language, with createM3UI({ pluginLocales: { hello: { … } } }).
export const messages = {
  en: { greeting: 'Hello from a plugin', body: 'Colors, language and direction follow the app.', wave: 'Wave', waves: '{n} waves' },
  es: { greeting: 'Hola desde un plugin', body: 'Colores, idioma y dirección siguen a la app.', wave: 'Saludar', waves: '{n} saludos' },
}
