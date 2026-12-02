<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{
  /** Words to switch between; only the one at `index` is visible. */
  words: string[]
  index: number
}>()

const items = ref<HTMLElement[]>([])
const width = ref<number>()

// offsetWidth is in layout pixels, so the slide's scale transform doesn't affect it.
// Slidev mounts upcoming slides hidden, where every width is 0. Skip those
// measurements and wait for the observer to report the real size.
function measure() {
  const w = items.value[props.index]?.offsetWidth
  if (w)
    width.value = w
}

let observer: ResizeObserver | undefined

onMounted(() => {
  observer = new ResizeObserver(measure)
  items.value.forEach(el => observer!.observe(el))
  measure()
  document.fonts?.ready.then(measure)
})
onBeforeUnmount(() => observer?.disconnect())
watch(() => props.index, measure, { flush: 'post' })
</script>

<template>
  <span class="swap-word" :style="{ width: width ? `${width}px` : undefined }">
    <span
      v-for="(word, i) in words"
      :key="word"
      ref="items"
      class="item"
      :class="{ before: i < index, after: i > index }"
      :aria-hidden="i !== index"
    >{{ word }}</span>
  </span>
</template>

<style scoped>
.swap-word {
  display: inline-grid;
  vertical-align: bottom;
  overflow-x: clip;
  transition: width 400ms ease;
}

.item {
  grid-area: 1 / 1;
  justify-self: start;
  white-space: nowrap;
  transition: opacity 300ms ease, transform 400ms ease;
}

.item.before {
  opacity: 0;
  transform: translateY(-0.6em);
}

.item.after {
  opacity: 0;
  transform: translateY(0.6em);
}
</style>
