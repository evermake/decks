<script setup lang="ts">
import { useNav, useSlideContext } from '@slidev/client'
import { computed, onUnmounted, ref, watch } from 'vue'

/**
 * Терминал: `npm install effect`, затем `npm uninstall` того,
 * что заменяет очередной модуль Effect.
 *
 * One click (`startAt`): все строки печатаются по очереди, без дополнительных кликов.
 * Анимация играет, только когда идём вперёд; иначе (назад, переход сразу на клик,
 * превью, экспорт) терминал сразу показан целиком.
 */
const props = withDefaults(defineProps<{ startAt?: number }>(), { startAt: 0 })

type Line =
  | { kind: 'install', pkg: string }
  | { kind: 'uninstall', pkgs: string[], module: string }
  | { kind: 'comment', text: string }

const lines: Line[] = [
  { kind: 'install', pkg: 'effect' },
  { kind: 'uninstall', pkgs: ['zod', 'yup', 'valibot', 'arktype', '@sinclair/typebox'], module: 'Schema' },
  { kind: 'uninstall', pkgs: ['pino', 'winston', 'bunyan', 'loglevel', 'consola'], module: 'Logger' },
  { kind: 'uninstall', pkgs: ['commander', 'yargs', '@stricli/core', '@oclif/core'], module: 'cli' },
  { kind: 'uninstall', pkgs: ['rxjs'], module: 'Stream' },
  { kind: 'comment', text: '# Ai, Atom, Config, FileSystem, Schedule, Redacted, Duration, …' },
]

/** Typing speed, and the pause after a line is typed before the next one starts. */
const CHAR_MS = 20
const PAUSE_MS = 400

const { $clicks, $renderContext } = useSlideContext()
const { isPrintMode } = useNav()

const active = computed(() => $clicks.value >= props.startAt)
const canAnimate = computed(() => ['slide', 'presenter'].includes($renderContext.value) && !isPrintMode.value)

/** Index of the last visible line. */
const step = ref(active.value ? lines.length - 1 : -1)
/** The line being typed right now (-1 when none). */
const typing = ref(-1)

let timer: ReturnType<typeof setTimeout> | undefined
function stop() {
  clearTimeout(timer)
  timer = undefined
  typing.value = -1
}

function typeLine(i: number) {
  step.value = i
  typing.value = i
  timer = setTimeout(() => {
    if (i < lines.length - 1)
      typeLine(i + 1)
    else
      typing.value = -1
  }, typedLength(lines[i]) * CHAR_MS + PAUSE_MS)
}

watch(active, (now) => {
  stop()
  if (!now)
    step.value = -1
  else if (canAnimate.value)
    typeLine(0)
  else
    step.value = lines.length - 1
})

onUnmounted(stop)

/** Length of the typed part, in characters — drives the typing animation. */
function typedLength(line: Line) {
  switch (line.kind) {
    case 'install': return `npm install ${line.pkg}`.length
    // +2 for the gap before the `# module` comment (margin-left: 2ch)
    case 'uninstall': return `npm uninstall ${line.pkgs.join(' ')}  # effect/${line.module}`.length
    case 'comment': return line.text.length
  }
}
</script>

<template>
  <div class="terminal">
    <div class="bar">
      <i /><i /><i />
      <span class="title">~/my-app</span>
    </div>
    <div class="body">
      <template v-for="(line, i) in lines" :key="i">
        <div
          v-if="i <= step"
          class="line"
          :class="{ past: i < step, typing: i === typing }"
          :style="{ '--n': typedLength(line), '--char-ms': `${CHAR_MS}ms` }"
        >
          <span class="prompt">$</span>
          <span class="typed">
            <template v-if="line.kind === 'install'">
              <span class="cmd">npm install</span> <span class="add">{{ line.pkg }}</span>
            </template>
            <template v-else-if="line.kind === 'uninstall'">
              <span class="cmd">npm uninstall</span>
              <span v-for="pkg in line.pkgs" :key="pkg" class="rm">{{ ` ${pkg}` }}</span>
              <span class="module"><span class="comment">#</span> effect/{{ line.module }}</span>
            </template>
            <span v-else class="comment">{{ line.text }}</span>
          </span>
          <span v-if="i === step" class="cursor" />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.terminal {
  width: 100%;
  border: 1px solid var(--slidev-code-border, rgb(255 255 255 / 0.14));
  border-radius: 0.6rem;
  background: rgb(0 0 0 / 0.35);
  overflow: hidden;
  font-family: var(--slidev-code-font-family);
  font-size: 0.9rem;
  line-height: 1.9;
}

.bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.8rem;
  border-bottom: 1px solid rgb(255 255 255 / 0.08);
  background: rgb(255 255 255 / 0.04);
}

.bar i {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.18);
}

.bar .title {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: rgb(255 255 255 / 0.4);
  font-size: 0.7rem;
}

.body {
  padding: 0.6rem 1rem 0.8rem;
}

.line {
  display: flex;
  align-items: center;
  white-space: nowrap;
  transition: opacity 0.4s ease;
}

.line.past {
  opacity: 0.45;
}

.prompt {
  margin-right: 1ch;
  color: #34d399;
}

.typed {
  display: inline-block;
  overflow: hidden;
  white-space: pre;
}

.cmd {
  color: #e1e4e8;
}

.add {
  color: #34d399;
}

.rm {
  color: #f87171;
}

.comment {
  color: rgb(255 255 255 / 0.4);
}

.module {
  display: inline-block;
  margin-left: 2ch;
  color: #fbbf24;
}

.cursor {
  width: 0.55em;
  height: 1.1em;
  margin-left: 0.3ch;
  background: rgb(255 255 255 / 0.7);
  animation: blink 1s steps(1) infinite;
}

/* Typing: reveal the line char by char. */
.line.typing .typed {
  animation: type calc(var(--n) * var(--char-ms)) steps(var(--n)) both;
}

.line.typing .cursor {
  animation: blink 1s steps(1) calc(var(--n) * var(--char-ms)) infinite;
}

@keyframes type {
  from { width: 0; }
  to { width: calc(var(--n) * 1ch); }
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
