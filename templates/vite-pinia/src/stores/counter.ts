import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

// An example store: use it anywhere with `const counter = useCounterStore()`, then delete it or make it yours
export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const double = computed(() => count.value * 2)
  function increment() {
    count.value++
  }
  return { count, double, increment }
})
