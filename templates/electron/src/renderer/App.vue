<script setup lang="ts">
import { computed } from 'vue'
import { useTheme, type MenuBarMenu } from '@m3ui-vue/m3ui-vue'
import { MTitleBar, useElectronWindow } from '@m3ui-vue/electron'
import Welcome from './components/Welcome.vue'

const win = useElectronWindow()
const { theme } = useTheme()

// The title bar's menus: plain data (native menus on macOS, M3 ones elsewhere)
const menus = computed<MenuBarMenu[]>(() => [
  {
    label: 'File',
    items: [{ label: 'Quit', icon: 'logout', shortcut: 'Ctrl+Q', onSelect: () => win.close() }],
  },
  {
    label: 'View',
    items: [
      { label: 'Light', selected: theme.value === 'light', onSelect: () => (theme.value = 'light') },
      { label: 'Dark', selected: theme.value === 'dark', onSelect: () => (theme.value = 'dark') },
      { label: 'System', selected: theme.value === 'system', onSelect: () => (theme.value = 'system') },
    ],
  },
])
</script>

<template>
  <div class="flex h-full flex-col">
    <MTitleBar title="__APP_TITLE__" :menus="menus" />
    <div class="min-h-0 flex-1 overflow-auto">
      <Welcome title="__APP_TITLE__" platform="Electron" file="src/renderer/App.vue" :bar="false" />
    </div>
  </div>
</template>
