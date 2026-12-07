// What Bambo says: hello, a word after each answer, goodbye. One line is picked at random each time, so a second run
// rarely sounds like the first. `{title}` is the project's name as a title.

export const pick = (list) => (Array.isArray(list) ? list[Math.floor(Math.random() * list.length)] : list)
const fill = (line, title) => line.replaceAll('{title}', title)

export const greetings = [
  "Let's make something expressive.",
  'Fresh shapes, springy motion, your colors.',
  'Material 3, ready when you are.',
  "A few questions and you're building.",
  "I'm a cookie with nine bumps. Let's build.",
  'New project? I love new projects.',
  'Grab a coffee, this takes a minute.',
  'Springs tuned, palettes mixed. Ready?',
  "Let's give your idea some nice corners.",
  "Tell me what you're making.",
  'Blank canvas, forty palettes. Where do we start?',
  "I've been waiting for you. Well, for about a second.",
  'Every great app started with a folder. This is yours.',
  "Let's get the boring part done, fast.",
  'Wobble, wobble. That means I\'m excited.',
  'Buttons, sheets, springs: all in the box.',
  'You bring the idea, I bring the corners.',
  'Somewhere, a component is waiting to be used.',
  'Dark mode? Already handled. What else?',
  'Five questions. Maybe six. Then the fun part.',
  'Ready to ship something pretty?',
  'Let\'s turn "what if" into "it works".',
]

/** What a name hints at: keywords (whole words, or inside longer names when 4+ letters), then what Bambo says */
export const topics = [
  [['blog', 'diary', 'journal', 'bitacora'], ['A blog! Writing is the best way to think out loud.', 'A blog: I can already picture the first post.', "{title}, a blog? Lists, cards and a cozy reading width, I've got you."]],
  [['shop', 'store', 'tienda', 'market', 'mercado', 'cart', 'ecommerce', 'boutique'], ['A shop! Cards for products, chips for filters, a badge on the cart.', "Selling things? I'll make the checkout button irresistible.", '{title}: open for business. Can I be the mascot?']],
  [['chat', 'messenger', 'message', 'mensajes', 'talk', 'whatsapp'], ['A chat app! Bubbles, typing dots, the works.', 'Chat: I love a good conversation. Even with myself.', "{title}: people are going to talk. In a good way."]],
  [['game', 'games', 'juego', 'juegos', 'arcade', 'quest', 'puzzle'], ['A game! Can I be the final boss?', "Games! Springs are perfect for that juicy feel.", '{title}: press start. I\'m ready.']],
  [['todo', 'todos', 'task', 'tasks', 'tareas', 'checklist', 'kanban'], ['A to-do app! First task: finish this setup. Almost done.', 'Tasks: checkboxes, swipes and that sweet "done" feeling.', 'Kanban, lists, deadlines. I\'ll keep it all tidy.']],
  [['note', 'notes', 'notas', 'memo', 'notebook', 'wiki'], ['Notes! A place for all those 3 a.m. ideas.', "A notes app. I'd write mine on a sticky note shaped like me.", '{title}: never forget a thing again.']],
  [['music', 'musica', 'song', 'songs', 'player', 'radio', 'spotify', 'playlist', 'beat'], ['Music! The seek bar and I are already dancing.', 'A player: big album art, a wavy progress line. Lovely.', '{title}: turn it up.']],
  [['photo', 'photos', 'fotos', 'gallery', 'galeria', 'camera', 'picture', 'pics', 'insta'], ['Photos! The carousel and the lightbox are stretching right now.', 'A gallery: say cheese.', '{title}: every picture deserves nice corners.']],
  [['video', 'videos', 'movie', 'movies', 'pelis', 'cinema', 'film', 'stream', 'tube'], ['Videos! Popcorn ready.', 'Something to watch? The player is all yours.', '{title}: lights, camera, components.']],
  [['weather', 'clima', 'tiempo', 'forecast', 'rain', 'sunny'], ['A weather app! I hope it says sunny.', 'Weather: I\'ll bring a dynamic color for every sky.', '{title}: cloudy with a chance of great UI.']],
  [['dashboard', 'admin', 'panel', 'analytics', 'metrics', 'stats', 'report', 'reports'], ['A dashboard! Charts, cards and numbers that count up.', 'Admin panels deserve to be pretty too.', '{title}: all the numbers, none of the mess.']],
  [['portfolio', 'resume', 'curriculum', 'personal', 'about', 'landing', 'homepage', 'website'], ['A portfolio! Time to show off.', 'Your corner of the internet. Make it yours.', '{title}: first impressions, handled.']],
  [['recipe', 'recipes', 'recetas', 'cook', 'cooking', 'cocina', 'food', 'comida', 'kitchen'], ['Recipes! Is there something with cookies? I am one.', 'A cooking app: big photos, timers, lots of flour.', '{title} smells delicious already.']],
  [['pizza', 'burger', 'coffee', 'cafe', 'bakery', 'restaurant', 'resto', 'menu', 'delivery'], ['Food! Save me a slice.', 'A place to eat? Tables, orders, a menu. Yum.', '{title}: I\'ll take the special.']],
  [['fitness', 'workout', 'gym', 'health', 'salud', 'run', 'running', 'yoga', 'steps'], ['Fitness! I do my bouncing every time you answer.', 'A workout app: progress rings and a lot of motivation.', '{title}: no skipping leg day.']],
  [['travel', 'trip', 'trips', 'viaje', 'viajes', 'tour', 'flight', 'hotel', 'booking'], ['Travel! Where are we going?', 'Trips: maps, dates and a carousel of places.', '{title}: pack your bags.']],
  [['map', 'maps', 'mapa', 'geo', 'route', 'gps', 'tracker', 'tracking'], ['Maps! There\'s a whole map family waiting for you.', 'Something on a map? Pins, routes, the works.', '{title}: you are here.']],
  [['calendar', 'calendario', 'agenda', 'schedule', 'booking', 'turnos', 'appointments', 'planner'], ['A calendar! Pickers, schedulers, all the dates.', 'Scheduling things? I never miss an appointment.', '{title}: see you on Tuesday.']],
  [['school', 'escuela', 'learn', 'learning', 'course', 'courses', 'edu', 'study', 'quiz', 'class'], ['Learning! I like a good quiz.', 'An app to learn? Teachers will love it.', '{title}: class is in session.']],
  [['bot', 'ai', 'gpt', 'llm', 'agent', 'assistant', 'copilot'], ['An AI app? I\'m a little intelligent myself. A little.', 'A bot! Can it talk to me?', '{title}: beep boop, in Material 3.']],
  [['finance', 'finanzas', 'money', 'budget', 'wallet', 'bank', 'expenses', 'gastos', 'invoice', 'billing', 'crm', 'erp'], ['Money things! Every number, nicely formatted.', 'Budgets and charts. Counting coins with style.', '{title}: let\'s make the numbers look good.']],
  [['social', 'feed', 'community', 'forum', 'friends', 'red'], ['A social app! Likes, comments and an endless feed.', 'Community! Bring your friends.', '{title}: the next place everyone hangs out.']],
  [['news', 'noticias', 'magazine', 'press', 'rss', 'reader'], ['News! Fresh headlines, crisp cards.', 'A reader: big type, calm colors.', '{title}: extra, extra!']],
  [['book', 'books', 'libro', 'libros', 'library', 'biblioteca', 'ebook'], ['Books! I\'ll keep your place.', 'A library: shelves of cards, lovely.', '{title}: chapter one.']],
  [['pet', 'pets', 'dog', 'dogs', 'cat', 'cats', 'perro', 'gato', 'mascota', 'vet'], ['Pets! I\'m basically one.', 'Dogs and cats? My favorite users.', '{title}: good boy. Good app.']],
  [['clock', 'timer', 'reloj', 'alarm', 'pomodoro', 'stopwatch', 'focus'], ['Time things! Tick, tock.', 'A timer: springy numbers that count down.', '{title}: right on time.']],
  [['home', 'house', 'casa', 'smart', 'iot', 'lights', 'domotica'], ['A smart home! Switches, sliders, cozy lights.', 'Home stuff? Turn on the lights for me.', '{title}: welcome home.']],
  [['garden', 'plant', 'plants', 'plantas', 'jardin', 'farm', 'green'], ['Plants! I\'ll remind you to water them.', 'A garden app: lots of green, maybe the Green palette?', '{title}: growing nicely.']],
  [['car', 'cars', 'auto', 'autos', 'garage', 'taller', 'fleet', 'parking'], ['Cars! Vroom.', 'Something with wheels. Buckle up.', '{title}: full speed ahead.']],
  [['wedding', 'boda', 'party', 'fiesta', 'event', 'events', 'evento', 'invite', 'rsvp'], ['A party! Confetti is built in, you know.', 'An event: dates, guests and a big celebration.', '{title}: I\'ll bring the confetti.']],
  [['docs', 'documentation', 'manual', 'handbook', 'guide', 'kb'], ['Docs! The most underrated kind of app.', 'Documentation: future you says thanks.', '{title}: read the fine manual.']],
  [['editor', 'ide', 'code', 'coder', 'devtools', 'terminal', 'playground'], ['A code tool! Very meta.', 'Editors, terminals, diffs. Dev heaven.', '{title}: for people like you.']],
  [['draw', 'paint', 'sketch', 'art', 'canvas', 'pixel', 'design', 'whiteboard'], ['Drawing! I posed for this.', 'Art! Bring the brushes.', '{title}: make it beautiful.']],
  [['crypto', 'nft', 'web3', 'token', 'blockchain'], ['Blockchain? I\'m just a cookie, but okay.', 'Web3! The charts will look great at least.', '{title}: to the moon, nicely rounded.']],
  [['restaurant', 'mesa', 'mesas', 'tables', 'orders', 'pedidos', 'pos', 'comanda'], ['Tables and orders! There\'s a floor plan component for that.', 'A restaurant app? I\'ll set the tables.', '{title}: table for two?']],
  [['hello', 'hola', 'world', 'mundo', 'first', 'primera', 'primer', 'starter'], ['Hello to you too!', 'Everyone starts somewhere. Great place to start.', '{title}: the first of many.']],
  [['test', 'tests', 'testing', 'prueba', 'pruebas', 'demo', 'tmp', 'temp', 'sandbox', 'scratch', 'foo', 'bar', 'asdf', 'qwerty'], ['Just testing? I\'ll do my best anyway.', 'A test run. No pressure, then.', 'Taking me for a spin? Fair.', "{title}. I'll pretend it's a real one."]],
  [['m3ui', 'm3', 'material', 'bambo'], ['Hey, that name sounds familiar!', 'Named after us? I\'m blushing.', '{title}: very on brand.']],
]

/** Bambo's word about the project's name: what it's about if it can tell, else something nice */
export function nameReaction(title, name = title) {
  const lower = name.toLowerCase()
  const words = lower.split(/[^a-z0-9]+/).filter(Boolean)
  const has = (k) => words.includes(k) || (k.length >= 4 && lower.includes(k))
  if (lower === 'm3ui-app') return pick(['The default name. Classic.', "Going with my suggestion? I'm flattered.", 'm3ui-app: you can rename it later, promise.'])
  const topic = topics.find(([keys]) => keys.some(has))
  if (topic) return fill(pick(topic[1]), title)
  if (/\d$/.test(lower) && /[a-z]/.test(lower)) return pick([`${title}? A sequel! The first one must have been great.`, `${title}: new version, new corners.`])
  if (lower.replace(/[^a-z0-9]/g, '').length > 24) return pick([`${title}. Long name, big plans.`, `${title}: a name with a story, I bet.`])
  if (lower.replace(/[^a-z0-9]/g, '').length <= 2) return pick([`${title}. Short and mysterious.`, `${title}: every letter counts.`])
  return fill(
    pick([
      '{title}. Love the name.',
      '{title}? Sounds like a hit.',
      'Hello, {title}.',
      '{title}. I can see it on a home screen already.',
      '{title}: short, sweet, memorable.',
      '{title}. That has a nice ring to it.',
      '{title}! I\'d download that.',
      'Ooh, {title}. Tell me more. Actually, don\'t, show me.',
      '{title}: sounds like a startup that gets acquired.',
      'I wrote {title} on my wish list.',
      '{title}. Big things start with good names.',
    ]),
    title,
  )
}

const templateLines = {
  vite: [
    'Vite it is: instant starts, instant reloads.',
    'Vite! Save a file, see it right away.',
    'Plain Vue and Vite. Classic, and fast.',
    'Vite: the fastest way from idea to browser tab.',
    'A web app! Everybody gets to use it, no install.',
  ],
  nuxt: [
    'Nuxt! Themed right from the first paint.',
    'Nuxt: server rendered, and no flash of the wrong theme.',
    'Nuxt it is. I brought auto-imports.',
    'Nuxt: search engines will love you.',
    'Server rendering and Material 3. Fancy.',
  ],
  electron: [
    "A desktop app! I'll bring the title bar.",
    'Electron: windows, menus, the works.',
    'Desktop! Menus and title bar in Material 3.',
    'Electron! And a bootsplash with my cousins the shapes.',
    'A real window with real buttons. Love it.',
  ],
  tauri: [
    'Tauri: tiny apps with Rust underneath. Fancy.',
    'Tauri! Small download, native window.',
    'Rust and Vue together. Bold choice.',
    'Tauri: the crab and the cookie, best friends.',
    'Tiny binaries, big ambitions.',
  ],
  capacitor: [
    'A phone app! The back button is on me.',
    'Capacitor: Android and iOS from one codebase.',
    'Mobile! Splash, haptics and system bars, sorted.',
    'In your pocket! I like it there.',
    'A phone app: thumbs will love those big touch targets.',
  ],
  plugin: [
    'A plugin! Others get to build with it too.',
    'A plugin: the theme, palettes and languages come for free.',
    'Making something to share? Love it.',
    'A plugin! The community thanks you in advance.',
    'Open source vibes. Nice.',
  ],
}

const paletteLines = {
  purple: ['Purple, my original color. Thank you.', 'The classic Material purple. Timeless.'],
  red: ['Red! Bold. Brave. Fast.', 'Red: nobody will miss your buttons.'],
  crimson: ['Crimson. Dramatic, I like it.'],
  pink: ['Pink! I feel adorable.', 'Pink: soft and confident.'],
  magenta: ['Magenta! Loud in the best way.'],
  orange: ['Orange! Energetic.', 'Orange: warm and friendly.'],
  'deep-orange': ['Deep orange, like a sunset.'],
  amber: ['Amber: golden hour, all day.'],
  gold: ['Gold! Fancy.', 'Gold: first place, obviously.'],
  green: ['Green! Fresh, like a new project.', 'Green means go.'],
  emerald: ['Emerald. Shiny and precious.'],
  lime: ['Lime! Zesty.'],
  teal: ['Teal: calm and smart.', 'Teal! A designer favorite.'],
  turquoise: ['Turquoise. Beach vibes.'],
  cyan: ['Cyan! Crisp and cool.'],
  blue: ['Blue: trustworthy and classic.', 'Blue! Like the sky on a good day.'],
  navy: ['Navy. Serious business.'],
  cobalt: ['Cobalt: deep and electric.'],
  sapphire: ['Sapphire. Precious.'],
  indigo: ['Indigo: somewhere between night and magic.'],
  violet: ['Violet! Almost my color.'],
  amethyst: ['Amethyst. A little mystical.'],
  mauve: ['Mauve: soft, a bit vintage.'],
  brown: ['Brown: like a well-baked cookie. Like me.'],
  rust: ['Rust! The Tauri crab would approve.'],
  sand: ['Sand: calm, warm, beachy.'],
  olive: ['Olive. Earthy and elegant.'],
  coral: ['Coral: under the sea.'],
  monochrome: ['Monochrome! Minimal and very chic.', 'Black and white. Your content will shine.'],
  slate: ['Slate: clean and professional.'],
  graphite: ['Graphite. Sharp.'],
  charcoal: ['Charcoal: dark and cozy.'],
  steel: ['Steel: strong and cool.'],
  iron: ['Iron: tough stuff.'],
  zinc: ['Zinc: very modern.'],
}

export const reactions = {
  name: nameReaction,
  template: (t) => pick(templateLines[t]),
  palette: (label, id) =>
    paletteLines[id] && Math.random() < 0.7
      ? pick(paletteLines[id])
      : pick([
          `${label} suits me.`,
          `Ooh, ${label}. Good taste.`,
          `${label}! I feel brand new.`,
          `${label} it is. Dark mode included.`,
          `${label}. Every component follows along.`,
          `${label}: and it's switchable at runtime, too.`,
          `${label}! Look at me, I changed color.`,
        ]),
  locale: {
    en: ['English it is.', 'English: every label, date and number.', 'English! Dates, numbers and labels, sorted.'],
    es: ['¡Hola! Todo en español.', 'Español: fechas, números y textos.', '¡Qué bueno! En español suena mejor.'],
    pt: ['Olá! Tudo em português.', 'Português: datas, números e textos.', 'Que legal! Em português.'],
    fr: ['Bonjour ! Tout en français.', 'Français : dates, nombres et textes.', 'Magnifique ! En français.'],
    de: ['Hallo! Alles auf Deutsch.', 'Deutsch: Daten, Zahlen und Texte.', 'Wunderbar! Auf Deutsch.'],
    pl: ['Cześć! Wszystko po polsku.', 'Polski: daty, liczby i teksty.', 'Super! Po polsku.'],
    ja: ['こんにちは！日本語でいきましょう。', '日本語：日付も数字も。', 'いいね！日本語で。'],
    zh: ['你好！一切都用中文。', '中文：日期、数字和文字。', '太好了！用中文。'],
    ko: ['안녕하세요! 모두 한국어로.', '한국어: 날짜, 숫자, 텍스트까지.', '좋아요! 한국어로.'],
    ar: ['مرحبًا! ومن اليمين إلى اليسار.', 'العربية: والواجهة من اليمين إلى اليسار.', 'رائع! كل شيء بالعربية.'],
  },
  pm: (pm) =>
    pick(
      {
        pnpm: ['pnpm: quick, and easy on the disk.', 'pnpm! My favorite, honestly.', 'pnpm it is. Tidy node_modules.', 'pnpm: one copy of everything. Efficient.'],
        npm: ['npm: the classic. Never lets you down.', 'Good old npm.', 'npm it is. Works everywhere.', 'npm: already on your machine. Easy.'],
        yarn: ['yarn it is. Knit away.', 'yarn! Cozy.', 'yarn: still spinning.', 'yarn! Want me to knit you a scarf?'],
        bun: ['bun! Speedy and warm from the oven.', 'bun: fresh out of the oven.', 'bun it is. Zoom.', 'A bun and a cookie. Breakfast is served.'],
      }[pm],
    ),
  extras: (chosen) => {
    if (!chosen.length) return pick(['Just the essentials. Add more anytime.', 'Nothing extra: light and simple.', 'Keeping it lean. Respect.'])
    if (chosen.length === 4) return pick(['Everything! A full kit.', 'All of it? You mean business.', 'The deluxe edition. Nice.'])
    const one = {
      router: ['Routes! Home and About to start, with a navigation bar.', 'Two pages and a navigation bar, coming up.'],
      pinia: ['Pinia! State that lives everywhere. There\'s a store to start.', 'Pinia: a pineapple for your state.'],
      vueuse: ['VueUse: hundreds of composables in your pocket.', 'VueUse! useEverything().'],
      vitest: ['Tests! Future you says thank you.', 'Vitest: green checks are the best feeling.'],
    }
    if (chosen.length === 1) return pick(one[chosen[0]])
    return pick([...chosen.flatMap((k) => one[k]), `${chosen.length} extras. Good picks.`])
  },
}
export const localeReaction = (locale) => pick(reactions.locale[locale] ?? reactions.locale.en)

/** Bambo's goodbye in the language picked for the app (one picked at random) */
export const farewell = {
  en: ['All set. Go make it yours!', "Done! Can't wait to see it.", 'Ready. Have fun out there!', 'Built. Now go build more.', "That's it! Show me when it's done."],
  es: ['¡Listo! A hacerlo tuyo.', '¡Ya está! Quiero ver qué armás.', 'Todo listo. ¡A divertirse!', '¡Hecho! Ahora lo bueno.', 'Listo. ¡Mostrámelo cuando esté!'],
  pt: ['Tudo pronto. Agora é com você!', 'Pronto! Quero ver o que vai sair.', 'Tudo certo. Divirta-se!', 'Feito! Agora vem a parte boa.'],
  fr: ["C'est prêt. À vous de jouer !", "Terminé ! J'ai hâte de voir ça.", 'Tout est prêt. Amusez-vous !', "Voilà ! Le meilleur reste à venir."],
  de: ['Fertig. Mach es zu deinem!', 'Erledigt! Bin gespannt, was draus wird.', 'Alles bereit. Viel Spaß!', 'Geschafft! Jetzt kommt der schöne Teil.'],
  pl: ['Gotowe. Teraz twoja kolej!', 'Zrobione! Nie mogę się doczekać.', 'Wszystko gotowe. Baw się dobrze!', 'Gotowe! Teraz najlepsza część.'],
  ja: ['準備完了。自分らしく作ろう！', 'できた！完成が楽しみ。', '準備OK。楽しんでね！', '完了！ここからが本番。'],
  zh: ['准备好了，开始创作吧！', '完成！期待你的作品。', '一切就绪，玩得开心！', '搞定！精彩的部分开始了。'],
  ko: ['준비 완료. 마음껏 만들어 보세요!', '다 됐어요! 결과가 기대돼요.', '모두 준비됐어요. 즐겁게 만들어요!', '완료! 이제 재미있는 부분이에요.'],
  ar: ['كل شيء جاهز. اجعله لك!', 'تم! متشوق لرؤية ما ستصنعه.', 'جاهز. استمتع!', 'انتهينا! الآن يبدأ الجزء الممتع.'],
}
export const goodbye = (locale) => pick(farewell[locale] ?? farewell.en)
export const greeting = () => pick(greetings)
