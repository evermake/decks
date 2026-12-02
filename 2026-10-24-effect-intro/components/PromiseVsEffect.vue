<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  /** Click at which the first row appears. */
  startAt?: number
}>(), { startAt: 1 })

const { $clicks } = useSlideContext()

const rows = [
  {
    q: 'Что это?',
    promise: 'результат вычисления',
    effect: 'описание вычисления',
  },
  {
    q: 'Когда запускается?',
    promise: 'в момент создания',
    effect: 'когда запустит рантайм',
  },
  {
    q: 'Как повторить при ошибке?',
    promise: 'никак',
    effect: 'Effect.retry',
  },
  {
    q: 'Как прервать по таймауту?',
    promise: 'никак',
    effect: 'Effect.timeout',
  },
] as const

const visible = computed(() => Math.max(0, $clicks.value - props.startAt + 1))
</script>

<template>
  <div class="cmp">
    <div class="head">
      <div />
      <div class="col-title promise">Promise</div>
      <div class="col-title effect">Effect</div>
    </div>
    <div
      v-for="(r, i) in rows"
      :key="r.q"
      class="row"
      :class="{ hidden: i >= visible }"
    >
      <div class="q">{{ r.q }}</div>
      <div class="cell promise">{{ r.promise }}</div>
      <div class="cell effect">{{ r.effect }}</div>
    </div>
  </div>
</template>

<style scoped>
.cmp {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
}
.head,
.row {
  display: grid;
  grid-template-columns: 1.1fr 1.2fr 1.2fr;
  gap: 0.75rem;
  align-items: center;
}
.row {
  padding: 0.55rem 0;
  border-top: 1px solid rgb(255 255 255 / 0.08);
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.row.hidden {
  opacity: 0;
  transform: translateY(6px);
}
.col-title {
  font-weight: 600;
  font-size: 1.1rem;
  padding-bottom: 0.3rem;
}
.col-title.promise { color: #fbbf24; }
.col-title.effect { color: #34d399; }
.q {
  color: rgb(255 255 255 / 0.45);
  font-size: 0.85rem;
}
.cell {
  font-size: 0.95rem;
}
.cell.promise { color: rgb(255 255 255 / 0.65); }
.cell.effect { color: #a7f3d0; }
</style>
