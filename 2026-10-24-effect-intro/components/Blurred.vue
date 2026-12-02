<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const props = defineProps<{
  /**
   * Click numbers at which the blur toggles on/off, starting blurred.
   * E.g. [1, 3] blurs at click 1 and unblurs at click 3.
   */
  atClicks?: number[]
}>()

const { $clicks } = useSlideContext()

const blurred = computed(() => {
  return (props.atClicks ?? [0]).includes($clicks.value)
})
</script>

<template>
  <div class="transition-[filter] duration-200" :class="blurred ? 'blur-2' : ''">
    <slot />
  </div>
</template>
