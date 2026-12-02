<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  /** How many type parameters are revealed: 1 → A, 2 → A+E, 3 → A+E+R. */
  params?: 1 | 2 | 3
  /** Which parameter is emphasized (the one this part of the talk is about). */
  highlight?: 'A' | 'E' | 'R' | null
}>(), { params: 1, highlight: null })

const all = [
  { key: 'A', term: 'Success', label: 'результат', color: '#34d399' },
  { key: 'E', term: 'Error', label: 'чем может упасть', color: '#f87171' },
  { key: 'R', term: 'Requirements', label: 'что ему нужно', color: '#60a5fa' },
] as const

const shown = computed(() => all.slice(0, props.params))
</script>

<template>
  <div class="sig">
    <div class="sig-line">
      <span class="kw">Effect</span><span class="punct">&lt;</span>
      <template v-for="(p, i) in shown" :key="p.key">
        <span v-if="i > 0" class="punct">,&nbsp;</span>
        <span class="param" :style="{ color: p.color }">
          <span
            class="letter"
            :style="{ opacity: !highlight || highlight === p.key ? 1 : 0.35 }"
          >{{ p.key }}</span>
          <!-- Anchored to the letter, so the label always points at its own parameter. -->
          <span
            class="sig-label"
            :class="{ low: i % 2 === 1 }"
            :style="{ opacity: !highlight || highlight === p.key ? 1 : 0.3 }"
          >
            <span class="tick" :style="{ background: p.color }" />
            <span class="term" :style="{ color: p.color }">{{ p.term }}</span>
            <span class="text">{{ p.label }}</span>
          </span>
        </span>
      </template>
      <span class="punct">&gt;</span>
    </div>
  </div>
</template>

<style scoped>
.sig {
  /* Reserve room for the absolutely positioned labels below the signature. */
  padding-bottom: 7.4rem;
  font-family: 'JetBrains Mono', monospace;
}
.sig-line {
  font-size: 3rem;
  font-weight: 300;
  letter-spacing: 0.02em;
  white-space: nowrap;
}
.kw { color: #e5e7eb; }
.punct { color: rgb(255 255 255 / 0.35); }
.param {
  position: relative;
  display: inline-block;
  font-weight: 600;
}
.letter {
  transition: opacity 0.4s ease;
}
.sig-label {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: opacity 0.4s ease;
}
.tick {
  width: 1px;
  height: 1.1rem;
  margin-bottom: 0.35rem;
  opacity: 0.6;
}
/* Neighbouring labels are wider than the gap between letters — drop every other one
   below the upper row (two text lines tall), so its tick passes between the upper labels. */
.sig-label.low .tick {
  height: 4.3rem;
}
.term,
.text {
  font-family: 'Google Sans', sans-serif;
  letter-spacing: 0;
  white-space: nowrap;
}
.term {
  font-size: 1.15rem;
  font-weight: 500;
  line-height: 1.3;
}
.text {
  font-size: 0.85rem;
  font-weight: 400;
  line-height: 1.4;
  color: rgb(255 255 255 / 0.55);
}
</style>
