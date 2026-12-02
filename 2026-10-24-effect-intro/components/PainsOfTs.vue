<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import IconErrorHandling from '~icons/lucide/octagon-x'
import IconDependencyInjection from '~icons/lucide/scan-box'
import IconInterruptions from '~icons/lucide/circle-power'
import IconComposition from '~icons/lucide/boxes'

type Color = 'gray' | 'red' | 'yellow' | 'green'

const props = defineProps<{
  /** Which heading to show. */
  title: 'typescript' | 'better'
  /** Per click (0-based), whether each block (in grid order) is blurred. */
  blurred: (0 | 1)[][]
  /** Per click (0-based), the color of each block (in grid order). */
  colors: Color[][]
}>()

const headings = {
  typescript: 'Что не так с TypeScript?',
  better: 'Можно ли лучше?',
} as const

const { $clicks } = useSlideContext()

/** Grid layout order (row-major, 2 columns) — matches the tuples in `blurred`/`colors`. */
const pains = [
  {
    icon: IconErrorHandling,
    title: 'Error Handling',
    text: 'Какие исключения может выбросить эта функция? Что, если изменится реализация?',
  },
  {
    icon: IconDependencyInjection,
    title: 'Dependency Injection',
    text: 'Как снизить coupling? Как это тестировать? Какие зависимости я забыл передать?',
  },
  {
    icon: IconInterruptions,
    title: 'Interruptions',
    text: 'Что насчёт graceful shutdown? Как отменить запрос, если он уже никому не нужен?',
  },
  {
    icon: IconComposition,
    title: 'Composition',
    text: 'Хорошо бы retry добавить. Для этой функции тоже. И телеметрию...',
  },
]

const currentBlurred = computed(() => props.blurred[$clicks.value])
const currentColors = computed(() => props.colors[$clicks.value])
</script>

<template>
  <div class="pains">
    <h2 class="pains-heading">{{ headings[props.title] }}</h2>
    <div class="pains-grid">
      <div
        v-for="(p, i) in pains"
        :key="p.title"
        class="pain-block"
        :class="[`is-${currentColors[i]}`, { 'is-blurred': currentBlurred[i] === 1 }]"
      >
        <div class="pain-head">
          <component :is="p.icon" class="pain-icon" />
          <span class="pain-title">{{ p.title }}</span>
        </div>
        <p class="pain-text">{{ p.text }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pains {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 1.5rem;
  width: 100%;
  height: 100%;
}

.pains-heading {
  margin: 0;
  text-align: center;
  font-weight: 600;
  font-size: 1.6rem;
}

.pains-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  width: 100%;
}

.pain-block {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 1rem;
  border-radius: 0.7rem;
  border: 1px solid;
  transition:
    filter 0.5s ease,
    opacity 0.5s ease,
    border-color 0.5s ease,
    color 0.5s ease,
    background-color 0.5s ease;
}

.pain-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pain-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.pain-title {
  font-weight: 600;
  font-size: 1.15rem;
}

.pain-text {
  font-size: 0.9rem;
  line-height: 1.4;
  opacity: 0.8;
}

.is-gray {
  border-color: rgb(255 255 255 / 0.12);
  color: rgb(255 255 255 / 0.35);
  background: rgb(255 255 255 / 0.03);
}

.is-red {
  border-color: #f87171;
  color: #fca5a5;
  background: rgb(248 113 113 / 0.09);
}
.is-red .pain-title {
  color: #f87171;
}

.is-yellow {
  border-color: #fbbf24;
  color: #fcd34d;
  background: rgb(251 191 36 / 0.08);
}
.is-yellow .pain-title {
  color: #fbbf24;
}

.is-green {
  border-color: #34d399;
  color: #6ee7b7;
  background: rgb(52 211 153 / 0.08);
}
.is-green .pain-title {
  color: #34d399;
}

/* Not yet revealed. */
.is-blurred {
  filter: blur(6px) grayscale(1);
  opacity: 0.55;
}
</style>
