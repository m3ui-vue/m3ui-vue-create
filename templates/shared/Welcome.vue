<script setup lang="ts">
// The starter page: delete it and write your app. Everything on it is the library's public API, so it doubles as
// a tour: components, the theme (light/dark/system), the 40 palettes, dynamic color from any seed, and effects.
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  MButton,
  MCard,
  MChip,
  MIcon,
  MIconButton,
  MSegmentedButton,
  MShape,
  fireConfetti,
  useColorPalette,
  useTheme,
  type ShapeName,
} from '@m3ui-vue/m3ui-vue'

const props = withDefaults(
  defineProps<{
    /** The app's name */
    title: string
    /** What it runs on: shown in the intro */
    platform: string
    /** The file to edit first */
    file: string
    /** Desktop apps draw their own title bar above this page */
    bar?: boolean
  }>(),
  { bar: true },
)

const { theme } = useTheme()
const { palette, palettes, set, setSeed, seed } = useColorPalette()

const themes = [
  { value: 'light', label: 'Light', icon: 'light_mode' },
  { value: 'dark', label: 'Dark', icon: 'dark_mode' },
  { value: 'system', label: 'Auto', icon: 'brightness_auto' },
]
const swatches = computed(() => palettes.filter((p) => p.id !== 'monochrome').slice(0, 14))
const custom = ref(seed.value?.seed ?? '#0b57d0')
function pickSeed(e: Event) {
  custom.value = (e.target as HTMLInputElement).value
  void setSeed(custom.value)
}

// The hero shape morphs through a few of M3's expressive shapes
const shapes: ShapeName[] = ['Cookie9Sided', 'Sunny', 'Clover4Leaf', 'Gem', 'Flower', 'Cookie12Sided']
const step = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => (timer = setInterval(() => step.value++, 2600)))
onBeforeUnmount(() => clearInterval(timer))

const count = ref(0)
function celebrate(e: MouseEvent) {
  count.value++
  fireConfetti(e)
}

const features = [
  { icon: 'widgets', title: '250+ components', text: 'Buttons to data tables, maps, charts and editors, all Material 3.' },
  { icon: 'palette', title: '40 palettes + any color', text: 'Dark mode, contrast levels and dynamic color from a seed.' },
  { icon: 'translate', title: '10 languages, RTL', text: 'Built-in text follows your locale; layouts mirror right to left.' },
  { icon: 'animation', title: 'Expressive motion', text: 'Real M3 springs, shape morphs, and respect for reduced motion.' },
]

function open(url: string) {
  window.open(url, '_blank', 'noopener')
}
</script>

<template>
  <div class="min-h-full bg-surface text-on-surface">
    <header v-if="props.bar" class="sticky top-0 z-10 flex items-center gap-3 bg-surface/90 px-4 py-3 backdrop-blur sm:px-6">
      <MShape shape="Cookie4Sided" class="size-8 text-primary" />
      <span class="text-title-large">{{ props.title }}</span>
      <span class="flex-1" />
      <MIconButton
        :icon="theme === 'dark' ? 'light_mode' : 'dark_mode'"
        :label="theme === 'dark' ? 'Light theme' : 'Dark theme'"
        @click="theme = theme === 'dark' ? 'light' : 'dark'"
      />
      <MIconButton icon="menu_book" label="Documentation" @click="open('https://m3ui.dev')" />
    </header>

    <main class="mx-auto flex max-w-5xl flex-col gap-10 px-4 pb-16 pt-8 sm:px-6 md:pt-14">
      <section class="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div class="flex flex-col items-start gap-5">
          <MChip tone="primary">Material 3 · Vue · Tailwind</MChip>
          <h1 class="text-display-medium md:text-display-large">
            Hello, <span class="text-primary">{{ props.title }}</span>
          </h1>
          <p class="max-w-xl text-body-large text-on-surface-variant">
            Your {{ props.platform }} app is ready. Edit
            <code class="rounded-md bg-surface-container-high px-1.5 py-0.5 font-mono text-body-medium text-on-surface">{{ props.file }}</code>
            and save: it reloads as you type.
          </p>
          <div class="flex flex-wrap gap-3">
            <MButton icon="menu_book" size="md" @click="open('https://m3ui.dev')">Read the docs</MButton>
            <MButton variant="tonal" icon="celebration" size="md" @click="celebrate">
              {{ count ? `Celebrated ${count}×` : 'Celebrate' }}
            </MButton>
          </div>
        </div>
        <div class="relative mx-auto grid size-56 place-items-center md:size-72" aria-hidden="true">
          <MShape :shape="shapes[step % shapes.length]!" class="absolute inset-0 text-primary-container" />
          <MShape :shape="shapes[(step + 3) % shapes.length]!" class="absolute inset-[22%] text-tertiary" />
          <MIcon name="waving_hand" :size="44" class="relative text-on-tertiary" />
        </div>
      </section>

      <MCard variant="filled" class="flex flex-col gap-6 rounded-[28px] p-6 md:p-8">
        <div>
          <h2 class="text-headline-small">Make it yours</h2>
          <p class="mt-1 text-body-medium text-on-surface-variant">
            Pick a palette or any color: every component follows. Your choice is remembered.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <button
            v-for="p in swatches"
            :key="p.id"
            type="button"
            :title="p.label"
            :aria-label="p.label"
            :aria-pressed="palette === p.id"
            class="grid size-10 place-items-center rounded-full transition-transform hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-secondary"
            :style="{ background: p.seed }"
            @click="set(p.id)"
          >
            <MIcon v-if="palette === p.id" name="check" :size="20" class="text-white" />
          </button>
          <label
            class="relative grid size-10 cursor-pointer place-items-center rounded-full border-2 border-dashed border-outline text-on-surface-variant hover:border-primary hover:text-primary"
            :class="palette === 'seed' ? 'border-solid border-primary text-primary' : ''"
            title="Any color"
          >
            <MIcon name="colorize" :size="20" />
            <input type="color" :value="custom" class="absolute inset-0 cursor-pointer opacity-0" aria-label="Any color" @input="pickSeed" />
          </label>
        </div>
        <MSegmentedButton v-model="theme" :options="themes" class="self-start" />
      </MCard>

      <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MCard v-for="f in features" :key="f.title" variant="outlined" class="flex flex-col gap-3 rounded-3xl p-5">
          <span class="grid size-12 place-items-center rounded-2xl bg-secondary-container text-on-secondary-container">
            <MIcon :name="f.icon" />
          </span>
          <h3 class="text-title-medium">{{ f.title }}</h3>
          <p class="text-body-medium text-on-surface-variant">{{ f.text }}</p>
        </MCard>
      </section>

      <footer class="flex flex-wrap items-center justify-between gap-3 text-body-small text-on-surface-variant">
        <span>Built with m3ui-vue</span>
        <span class="flex gap-4">
          <a class="hover:text-primary" href="https://m3ui.dev/components/buttons" target="_blank" rel="noopener">Components</a>
          <a class="hover:text-primary" href="https://m3ui.dev/examples" target="_blank" rel="noopener">Examples</a>
          <a class="hover:text-primary" href="https://github.com/m3ui-vue/m3ui-vue" target="_blank" rel="noopener">GitHub</a>
        </span>
      </footer>
    </main>
  </div>
</template>
