<!--
  Bottom bar of every slide: click progress on the left, slide number out of the
  total on the right. One dot per step, the initial one included (so the first dot
  is always filled): ● shown, ○ still to come. No dots on slides without clicks.
  Hide it on a slide with `footer: false`.
-->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $page, $nav, $clicks, $clicksContext, $frontmatter } = useSlideContext()

const clicksTotal = computed(() => $clicksContext.total - $clicksContext.clicksStart)
const steps = computed(() => clicksTotal.value > 0 ? clicksTotal.value + 1 : 0)
const stepsShown = computed(() => $clicks.value - $clicksContext.clicksStart + 1)

// Dots are SVG circles, not bordered boxes: CSS borders on fractional sizes get
// snapped to whole pixels differently per dot in the PDF export.
const DOT = { pitch: 11, r: 3.2, stroke: 1, h: 8 }
const dotsWidth = computed(() => (steps.value - 1) * DOT.pitch + DOT.h)
</script>

<template>
  <footer v-if="$frontmatter.footer !== false" class="slide-bar">
    <svg
      v-if="steps"
      class="clicks"
      :width="dotsWidth"
      :height="DOT.h"
      :viewBox="`0 0 ${dotsWidth} ${DOT.h}`"
    >
      <circle
        v-for="i in steps"
        :key="i"
        class="dot"
        :class="{ done: i <= stepsShown }"
        :cx="DOT.h / 2 + (i - 1) * DOT.pitch"
        :cy="DOT.h / 2"
        :r="i <= stepsShown ? DOT.r : DOT.r - DOT.stroke / 2"
      />
    </svg>
    <div class="slide-no">
      {{ $page }}<span class="total">/{{ $nav.total }}</span>
    </div>
  </footer>
</template>

<style scoped>
.slide-bar {
  position: absolute;
  left: 1.5rem;
  right: 1.5rem;
  bottom: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: rgb(255 255 255 / 0.3);
  font-size: 0.9rem;
  pointer-events: none;
}

.clicks {
  display: block;
}

.dot {
  fill: none;
  stroke: rgb(255 255 255 / 0.15);
  stroke-width: 1px;
}

.dot.done {
  fill: rgb(255 255 255 / 0.28);
  stroke: none;
}

.slide-no {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}

.total {
  opacity: 0.6;
}
</style>
