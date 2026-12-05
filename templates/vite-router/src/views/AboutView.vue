<script setup lang="ts">
import { MButton, MCard, MIcon } from '@m3ui-vue/m3ui-vue'
</script>

<template>
  <main class="mx-auto flex min-h-full max-w-2xl flex-col justify-center gap-6 px-6 py-12">
    <MCard variant="filled" class="flex flex-col items-start gap-4 rounded-[28px] p-8">
      <span class="grid size-14 place-items-center rounded-2xl bg-tertiary-container text-on-tertiary-container">
        <MIcon name="route" />
      </span>
      <h1 class="text-headline-medium">A second page</h1>
      <p class="text-body-large text-on-surface-variant">
        Routes live in <code class="font-mono">src/router.ts</code>. Buttons and navigation items take a
        <code class="font-mono">to</code> and become router links.
      </p>
      <MButton variant="tonal" icon="arrow_back" to="/">Back home</MButton>
    </MCard>
  </main>
</template>
