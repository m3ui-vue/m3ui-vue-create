<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { MSplash } from '@m3ui-vue/m3ui-vue'
import { hideNativeSplash } from '@m3ui-vue/capacitor/splash'
import Welcome from './components/Welcome.vue'

// MSplash takes over from the native splash (hidden once it's on screen, so nothing blinks) and stays until the app
// has what it needs: load your first data here
const booting = ref(true)
onMounted(async () => {
  await new Promise((r) => setTimeout(r, 600))
  booting.value = false
})
</script>

<template>
  <Welcome title="__APP_TITLE__" platform="Capacitor" file="src/App.vue" />
  <MSplash v-model="booting" icon="deployed_code" title="__APP_TITLE__" @shown="hideNativeSplash" />
</template>
