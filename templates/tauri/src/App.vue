<script setup lang="ts">
import { MTitleBar } from '@m3ui-vue/tauri'
import Welcome from './components/Welcome.vue'
</script>

<template>
  <div class="flex h-full flex-col">
    <!-- 'auto': system buttons where Tauri draws them well, M3 ones elsewhere. https://m3ui.dev/integrations/tauri -->
    <MTitleBar title="__APP_TITLE__" controls="auto" />
    <div class="min-h-0 flex-1 overflow-auto">
      <Welcome title="__APP_TITLE__" platform="Tauri" file="src/App.vue" :bar="false" />
    </div>
  </div>
</template>
