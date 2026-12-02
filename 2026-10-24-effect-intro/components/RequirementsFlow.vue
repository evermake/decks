<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

/**
 * Канал R: эффект «просит» сервисы, `Effect.provideService` их подставляет,
 * а компилятор не даёт запустить программу, пока R !== never.
 *
 * Clicks (relative to `startAt`):
 *   0 — программе нужны Env и Network → runPromise не компилируется
 *   1 — подставили realEnv → R = Network
 *   2 — подставили realNetwork → R = never
 */
const props = withDefaults(defineProps<{ startAt?: number }>(), { startAt: 0 })

const { $clicks } = useSlideContext()
const step = computed(() => Math.min(2, Math.max(0, $clicks.value - props.startAt)))

type Slot = {
  name: string
  // Implementation shown at each step; `null` means the socket is empty.
  impl: (string | null)[]
}

const slots: Slot[] = [
  { name: 'Env', impl: [null, 'realEnv', 'realEnv'] },
  { name: 'Network', impl: [null, null, 'realNetwork'] },
]

const implAt = (s: Slot) => s.impl[step.value]

const rType = computed(() => {
  const left = slots.filter(s => !implAt(s)).map(s => s.name)
  return left.length ? left.join(' | ') : 'never'
})

const runnable = computed(() => rType.value === 'never')
</script>

<template>
  <div class="rf">
    <div class="type-line">
      <span class="dim">Effect&lt;</span>User<span class="dim">, </span>UserError<span class="dim">, </span>
      <span class="r" :class="{ ok: runnable }">{{ rType }}</span>
      <span class="dim">&gt;</span>
    </div>

    <div class="needs">
      <div
        v-for="s in slots"
        :key="s.name"
        class="need"
        :class="{ filled: implAt(s) }"
      >
        <div class="socket">
          <span class="dot" />
          <span class="name">{{ s.name }}</span>
        </div>
        <div class="plug">
          <span class="arrow">←</span>
          <Transition name="swap" mode="out-in">
            <code :key="implAt(s) ?? ''">{{ implAt(s) ?? '' }}</code>
          </Transition>
        </div>
      </div>
    </div>

    <div class="run" :class="{ ok: runnable }">
      <code>Effect.runPromise(…)</code>
      <span class="verdict">{{ runnable ? '✅ компилируется' : '❌ не компилируется' }}</span>
    </div>
  </div>
</template>

<style scoped>
.rf {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  align-items: center;
  font-family: 'JetBrains Mono', monospace;
}
.type-line {
  font-size: 1.3rem;
}
.dim { color: rgb(255 255 255 / 0.35); }
.r {
  color: #60a5fa;
  transition: color 0.4s ease;
}
.r.ok { color: #34d399; }

.needs {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 32rem;
}
.need {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.55rem 0.8rem;
  border: 1px solid rgb(96 165 250 / 0.4);
  background: rgb(96 165 250 / 0.07);
  border-radius: 0.6rem;
  transition: all 0.4s ease;
}
.need.filled {
  border-color: rgb(52 211 153 / 0.5);
  background: rgb(52 211 153 / 0.08);
}
.socket { display: flex; align-items: center; gap: 0.5rem; }
.dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 999px;
  background: #60a5fa;
  transition: background 0.4s ease;
}
.need.filled .dot { background: #34d399; }
.name { color: #bfdbfe; font-size: 0.95rem; }
.need.filled .name { color: #a7f3d0; }
.plug {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.8rem;
  color: rgb(255 255 255 / 0.55);
  opacity: 0;
  transition: opacity 0.4s ease;
}
.need.filled .plug { opacity: 1; }
.arrow { color: #34d399; }

.run {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.9rem;
  color: rgb(255 255 255 / 0.6);
}
.verdict { font-size: 0.85rem; }

.swap-enter-active,
.swap-leave-active { transition: opacity 0.2s ease, transform 0.2s ease; }
.swap-enter-from { opacity: 0; transform: translateY(-0.3rem); }
.swap-leave-to { opacity: 0; transform: translateY(0.3rem); }
</style>
