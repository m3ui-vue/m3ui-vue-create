<script setup lang="ts">
import { MButton, MCard, MSegmentedButton, useColorPalette, useTheme } from '@m3ui-vue/m3ui-vue'
import { MHelloCard } from '__APP_NAME__'
import { ref, watch } from 'vue'
import { locale, spanish } from './main'

const { theme } = useTheme()
const { palettes, set } = useColorPalette()
const lang = ref<'en' | 'es'>('en')
const dir = ref<'ltr' | 'rtl'>('ltr')
watch(lang, (l) => (locale.value = l === 'es' ? spanish : {}))
watch(dir, (d) => (document.documentElement.dir = d))
const themes = [
  { value: 'light', label: 'Light', icon: 'light_mode' },
  { value: 'dark', label: 'Dark', icon: 'dark_mode' },
]
</script>

<template>
  <main class="mx-auto flex min-h-full max-w-3xl flex-col gap-6 bg-surface px-6 py-10 text-on-surface">
    <h1 class="text-headline-medium">__APP_NAME__</h1>
    <MHelloCard />
    <MCard variant="outlined" class="flex flex-col gap-4 p-5">
      <p class="text-title-small">Try it the way apps will use it</p>
      <div class="flex flex-wrap gap-3">
        <MSegmentedButton v-model="theme" :options="themes" />
        <MSegmentedButton v-model="lang" :options="[{ value: 'en', label: 'English' }, { value: 'es', label: 'Español' }]" />
        <MSegmentedButton v-model="dir" :options="[{ value: 'ltr', label: 'LTR' }, { value: 'rtl', label: 'RTL' }]" />
      </div>
      <div class="flex flex-wrap gap-2">
        <MButton v-for="p in palettes.slice(0, 8)" :key="p.id" variant="tonal" size="sm" @click="set(p.id)">{{ p.label }}</MButton>
      </div>
    </MCard>
  </main>
</template>
