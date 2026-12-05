<script setup lang="ts">
/**
 * A sample component made with the m3ui-vue kit: M3 color roles plus the plugin's own `hello` color, logical
 * spacing (right to left works), localized text, a spring, state layer, focus ring and a 48px touch target.
 *
 * @slot default Extra content under the text
 */
import { ref } from 'vue'
import { MIcon } from '@m3ui-vue/m3ui-vue'
import { TOUCH_TARGET, formatMessage, useLocale, usePluginLocale, useSpring, vStateLayer } from '@m3ui-vue/m3ui-vue/kit'
import { messages } from './locale'

const props = defineProps<{
  /** Overrides the localized greeting */
  title?: string
}>()

const t = usePluginLocale('hello', messages)
const locale = useLocale()

// The hand waves on an M3 spring (no motion under reduced motion)
const hand = ref<HTMLElement>()
const angle = ref(0)
const count = ref(0)
useSpring(
  () => [angle.value],
  ([a]) => {
    if (hand.value) hand.value.style.transform = `rotate(${a}deg)`
  },
)
function wave() {
  count.value++
  angle.value = angle.value === 0 ? 24 : 0
  setTimeout(() => (angle.value = 0), 180)
}
</script>

<template>
  <div class="m3-hello-card flex items-center gap-4 rounded-3xl bg-hello-container p-4 text-on-hello-container">
    <span class="grid size-14 shrink-0 place-items-center rounded-2xl bg-hello text-on-hello">
      <span ref="hand" class="inline-flex origin-[70%_80%]"><MIcon name="waving_hand" /></span>
    </span>
    <div class="min-w-0 flex-1">
      <p class="text-title-medium">{{ props.title ?? t.greeting }}</p>
      <p class="text-body-medium opacity-80">
        {{ count ? formatMessage(t.waves, { n: count }, locale.lang) : t.body }}
      </p>
      <slot />
    </div>
    <button
      v-state-layer
      type="button"
      :class="[
        'relative shrink-0 rounded-full bg-hello px-5 py-2.5 text-label-large text-on-hello',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-secondary',
        TOUCH_TARGET,
      ]"
      @click="wave"
    >
      {{ t.wave }}
    </button>
  </div>
</template>

<style>
/* Defaults on the component's own class, in a layer: a consumer's utilities always win */
@layer base {
  .m3-hello-card {
    display: flex;
  }
}
</style>
