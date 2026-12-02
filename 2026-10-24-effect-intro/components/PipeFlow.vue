<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

/**
 * How the value flows through f, g, h — drawn as curved arrows over one big line.
 *
 *   nested   — h(g(f(effect)))       arrows jump right to left
 *   operator — effect | f | g | h    the wish: left to right
 *   pipe     — effect.pipe(f, g, h)  what Effect actually has
 *
 * `effect`, `f`, `g`, `h` keep their identity between modes, so they glide to
 * their new places; the punctuation fades in and out around them.
 *
 * Colors live in CSS / :style on purpose: UnoCSS attributify reads SVG
 * presentation attributes (`stroke`, `opacity`, …) as utilities.
 *
 * Outside the live slide (export, overview, previews) nothing animates: the arrows
 * are drawn right away, so the PDF export doesn't catch them half-drawn.
 */
type Mode = 'nested' | 'operator' | 'pipe'
const props = withDefaults(defineProps<{
  mode: Mode
  /** Replays the arrows when it turns true (e.g. when the panel is revealed). */
  active?: boolean
}>(), { active: true })

type Name = 'effect' | 'f' | 'g' | 'h'
type Token = { key: string, text: string, name?: Name }

const COLORS: Record<Name, string> = {
  effect: '#e5e7eb',
  f: '#fbbf24',
  g: '#38bdf8',
  h: '#f472b6',
}

const n = (name: Name): Token => ({ key: name, text: name, name })
const p = (key: string, text: string): Token => ({ key, text })

const LINES: Record<Mode, Token[]> = {
  nested: [n('h'), p('n1', '('), n('g'), p('n2', '('), n('f'), p('n3', '('), n('effect'), p('n4', ')))')],
  operator: [n('effect'), p('o1', ' | '), n('f'), p('o2', ' | '), n('g'), p('o3', ' | '), n('h')],
  pipe: [n('effect'), p('p1', '.pipe('), n('f'), p('p2', ', '), n('g'), p('p3', ', '), n('h'), p('p4', ')')],
}

const { $renderContext } = useSlideContext()
const { isPrintMode } = useNav()
const canAnimate = computed(() => ['slide', 'presenter'].includes($renderContext.value) && !isPrintMode.value)

/** The order the value travels in, whatever the notation. */
const FLOW: Name[] = ['effect', 'f', 'g', 'h']

type Arc = { d: string, head: string, color: string }

const root = ref<HTMLElement>()
const size = ref({ w: 0, h: 0 })
const arcs = ref<Arc[]>([])
/** Bumped to remount the arrows, which replays their drawing animation. */
const drawKey = ref(0)

function measure() {
  const el = root.value
  const line = el?.querySelector<HTMLElement>('.line')
  if (!el || !line)
    return
  size.value = { w: el.offsetWidth, h: el.offsetHeight }

  // offset* ignore transforms, so these are final positions even mid-glide
  // and in slide units regardless of the slide's scale.
  const at = (name: Name) => {
    const t = line.querySelector<HTMLElement>(`[data-name="${name}"]`)!
    return {
      x: line.offsetLeft + t.offsetLeft + t.offsetWidth / 2,
      y: line.offsetTop + t.offsetTop,
    }
  }

  arcs.value = FLOW.slice(1).map((to, i) => {
    const a = at(FLOW[i])
    const b = at(to)
    const y = a.y - 4
    const lift = Math.min(70, 18 + Math.abs(b.x - a.x) * 0.35)
    return {
      d: `M ${a.x} ${y} C ${a.x} ${y - lift}, ${b.x} ${y - lift}, ${b.x} ${y}`,
      head: `M ${b.x - 4.5} ${y - 7} L ${b.x} ${y} L ${b.x + 4.5} ${y - 7}`,
      color: COLORS[to],
    }
  })
}

async function redraw() {
  await nextTick()
  measure()
  drawKey.value++
}

watch(() => [props.mode, props.active], redraw)

let observer: ResizeObserver | undefined
onMounted(() => {
  redraw()
  document.fonts?.ready.then(measure)
  observer = new ResizeObserver(measure)
  observer.observe(root.value!)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="pipe-flow" :class="{ static: !canAnimate }">
    <svg
      class="arrows"
      :width="size.w"
      :height="size.h"
      :viewBox="`0 0 ${size.w} ${size.h}`"
    >
      <g v-if="active" :key="drawKey">
        <template v-for="(a, i) in arcs" :key="i">
          <path class="arc" :d="a.d" pathLength="1" :style="{ stroke: a.color, '--i': i }" />
          <path class="head" :d="a.head" :style="{ stroke: a.color, '--i': i }" />
        </template>
      </g>
    </svg>

    <TransitionGroup tag="div" name="tok" class="line">
      <span
        v-for="t in LINES[mode]"
        :key="t.key"
        class="tok"
        :class="{ punct: !t.name }"
        :data-name="t.name"
        :style="t.name ? { color: COLORS[t.name] } : undefined"
      >{{ t.text }}</span>
    </TransitionGroup>

  </div>
</template>

<style scoped>
.pipe-flow {
  position: relative;
  padding-top: 3.6rem;
  text-align: center;
}

.arrows {
  position: absolute;
  inset: 0;
  overflow: visible;
  pointer-events: none;
}

.line {
  position: relative;
  display: inline-block;
  font-family: var(--slidev-code-font-family, 'JetBrains Mono', monospace);
  font-size: 2.2rem;
  line-height: 1.2;
  white-space: pre;
}

.tok {
  position: relative;
  display: inline-block;
  font-weight: 700;
}

.tok.punct {
  color: rgb(255 255 255 / 0.45);
  font-weight: 400;
}

.tok-move {
  transition: transform 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}
.tok-enter-active,
.tok-leave-active {
  transition: opacity 0.3s ease;
}
.tok-enter-active {
  transition-delay: 0.2s;
}
.tok-enter-from,
.tok-leave-to {
  opacity: 0;
}
/* Leaving punctuation stays where it was while the names glide past it. */
.tok-leave-active {
  position: absolute;
}

.arc {
  fill: none;
  stroke-width: 1.6px;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw 0.4s ease forwards;
  animation-delay: calc(0.45s + var(--i) * 0.3s);
}

.head {
  fill: none;
  stroke-width: 1.6px;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0;
  animation: show 0.12s ease forwards;
  animation-delay: calc(0.8s + var(--i) * 0.3s);
}

/* Export, overview, previews: final state right away. */
.static .tok {
  transition: none;
}
.static .arc {
  animation: none;
  stroke-dashoffset: 0;
}
.static .head {
  animation: none;
  opacity: 1;
}

@keyframes draw {
  to { stroke-dashoffset: 0; }
}
@keyframes show {
  to { opacity: 1; }
}
</style>
