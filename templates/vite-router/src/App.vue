<script setup lang="ts">
import { useRoute } from 'vue-router'
import { MShortNavigationBar } from '@m3ui-vue/m3ui-vue'

const route = useRoute()
const items = [
  { value: '/', label: 'Home', icon: 'home', to: '/' },
  { value: '/about', label: 'About', icon: 'info', to: '/about' },
]
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="min-h-0 flex-1 overflow-auto">
      <RouterView />
    </div>
    <MShortNavigationBar :model-value="route.path" :items="items" />
  </div>
</template>
