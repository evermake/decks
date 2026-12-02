---
transition: slide-up
clicks: 1
---

<PainsOfTs
  title="better"
  :blurred="[[0,0,0,0],[0,0,0,0]]"
  :colors="[['red','gray','gray','gray'],['green','red','gray','gray']]"
/>

---
layout: center
transition: slide-up
---

<EffectSignature :params="3" highlight="R" />

---
transition: slide-left
---

<div class="flex items-center justify-center h-full">

````md magic-move {duration:450}
<<< @/snippets/eff-di.ts#problem-1
<<< @/snippets/eff-di.ts#problem-2 {*|2,9,13}
````

</div>

---
transition: slide-left
---

### Сервисы

<div class="flex items-center justify-center h-90">

````md magic-move {duration:450}
<<< @/snippets/eff-di.ts#network-1
<<< @/snippets/eff-di.ts#network-2
<<< @/snippets/eff-di.ts#env-1
<<< @/snippets/eff-di.ts#env-2
````

</div>

---
transition: slide-up
---

<div class="flex items-center justify-center h-full">

````md magic-move {duration:450}
<<< @/snippets/eff-di.ts#tag-0
<<< @/snippets/eff-di.ts#tag-1
<<< @/snippets/eff-di.ts#tag-2
<<< @/snippets/eff-di.ts#tag-3
<<< @/snippets/eff-di.ts#tag-4 {*|7-8}
````

</div>

---
transition: slide-down
---

<div class="flex flex-col items-center justify-center h-full">
  <img src="/react-context.png" class="h-100 rounded-xl">
  <p class="text-gray-500 text-sm">
    <a href="https://react.dev/learn/passing-data-deeply-with-context">react.dev: Passing Data Deeply with Context</a>
  </p>
</div>

---
transition: fade
---

<div class="flex items-center justify-center h-full">

````md magic-move {duration:450}
<<< @/snippets/eff-di.ts#tag-4
<<< @/snippets/eff-di.ts#run-0
<<< @/snippets/eff-di.ts#run-1
<<< @/snippets/eff-di.ts#run-2
<<< @/snippets/eff-di.ts#run-3
````

</div>

---
clicks: 2
transition: fade
---

<div class="flex items-center justify-center h-full">
  <RequirementsFlow />
</div>

---
transition: slide-down
---

<div class="flex items-center justify-center h-full">

````md magic-move {duration:450}
<<< @/snippets/eff-di.ts#wire-0
<<< @/snippets/eff-di.ts#wire-1
<<< @/snippets/eff-di.ts#wire-2
<<< @/snippets/eff-di.ts#wire-3
````

</div>

---
transition: slide-down
---

### Dependency Injection (Effect)

<div class="di-wins">
  <div v-click class="win">
    <div class="i-lucide-check win-icon" />
    <span>Зависимости отражены в типах <span class="hint">(type-safe)</span></span>
  </div>
  <div v-click class="win">
    <div class="i-lucide-check win-icon" />
    <span>Зависимости не нужно протаскивать <span class="hint">(arg-drilling)</span></span>
  </div>
  <div v-click class="win">
    <div class="i-lucide-check win-icon" />
    <span>Зависимости легко подменить</span>
  </div>
</div>

<style>
.di-wins {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.1rem;
  height: 80%;
  font-size: 1.2rem;
}

.win {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.win-icon {
  flex-shrink: 0;
  font-size: 1.4rem;
  color: #34d399;
}

.hint {
  margin-left: 0.25rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75em;
  color: rgb(255 255 255 / 0.45);
}
</style>
