---
transition: slide-up
clicks: 1
---

<PainsOfTs
  title="better"
  :blurred="[[0,0,0,0],[0,0,0,0]]"
  :colors="[['green','green','red','gray'],['green','green','green','red']]"
/>

---
transition: slide-up
---

### Композиция

<div class="flex items-center justify-center h-100 -mx-8">

````md magic-move {duration:450}
<<< @/snippets/eff-basics.ts#compose-1
<<< @/snippets/eff-basics.ts#compose-2
<<< @/snippets/eff-basics.ts#compose-3
<<< @/snippets/eff-basics.ts#compose-4
<<< @/snippets/eff-basics.ts#compose-nested
````

</div>

---
transition: slide-down
---

### А может, как в jQuery?

<div class="grid grid-cols-2 gap-4 mt-12">
<div>

<div class="chain-label">jQuery</div>

```ts
$('#user')
  .addClass('admin')
  .text('Привет!')
  .fadeIn(200)
```

</div>
<div>

<div class="chain-label">Effect (на методах)</div>

```ts
const effect = fetchUserEffect('admin')
  .map(user => user.name)
  .retry({ times: 3 })
  .withSpan('fetchUser')
```

</div>
<div v-click class="point is-red">
  <b>Не расширить снаружи</b>
  Свой метод — только патчем чужого прототипа: <code>$.fn.myPlugin = ...</code>
</div>
<div v-click class="point is-red">
  <b>Нет tree-shaking</b>
  Методы нельзя импортировать по одному — в бандл едет вся библиотека
</div>
</div>

<style>
.chain-label {
  margin-bottom: 0.5rem;
  text-align: center;
  color: #9ca3af;
}
</style>

---
transition: slide-up
---

### Композиция

<div class="compose flex items-center justify-center h-100 -mx-8">

<div class="relative shrink-0">

````md magic-move {duration:450}
<<< @/snippets/eff-basics.ts#compose-4
<<< @/snippets/eff-basics.ts#compose-4
<<< @/snippets/eff-basics.ts#compose-4-data-first
````

<div v-click="1" class="label">Data-first</div>

</div>

<div v-click="1" class="data-last relative">
<div class="label">Data-last</div>
<div class="clip">

````md magic-move {at:2, duration:450}
<<< @/snippets/eff-basics.ts#compose-4-data-last-plain
<<< @/snippets/eff-basics.ts#compose-4-data-last
````

</div>
</div>

</div>

<style>
/* The data-last snippet grows from zero width, pushing the first one to the left. */
.compose .data-last {
  display: grid;
  grid-template-columns: 1fr;
  margin-left: 1rem;
  transition: grid-template-columns 500ms ease, margin-left 500ms ease, opacity 500ms ease;
}

.compose .data-last.slidev-vclick-hidden {
  grid-template-columns: 0fr;
  margin-left: 0;
}

.compose .data-last > .clip {
  min-width: 0;
  overflow: hidden;
}

.compose .data-last > .clip > * {
  width: max-content;
}

.compose .label {
  position: absolute;
  inset: auto 0 100% 0;
  margin-bottom: 0.5rem;
  text-align: center;
  white-space: nowrap;
  color: #9ca3af;
  transition: opacity 500ms ease;
}
</style>

---
clicks: 4
transition: slide-up
---

<div class="pipe-story">
<div class="code">

````md magic-move {duration:450}
<<< @/snippets/eff-basics.ts#compose-4-data-last-plain
<<< @/snippets/eff-basics.ts#pipe-why-1
<<< @/snippets/eff-basics.ts#pipe-why-2
````

</div>

<PipeFlow
  v-click="2"
  class="flow"
  :mode="$clicks >= 4 ? 'operator' : 'nested'"
  :active="$clicks >= 3"
/>

</div>

<style>
/* Code anchored at the top, the flow at the bottom: the tall middle step of the
   code shows before the flow appears, so they never overlap. */
.pipe-story {
  position: relative;
  display: flex;
  justify-content: center;
  height: 22rem;
  margin-top: 3rem; /* no heading: centers the block on the slide */
}

/* As wide as the widest step, so the code doesn't shift sideways between steps. */
.pipe-story .code {
  width: 25rem;
}

.pipe-story .code .slidev-code {
  width: 100%;
}

.pipe-story .flow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2rem;
}
</style>

---
transition: slide-down
---

### |> Pipeline Operator

<div class="flex flex-col items-center justify-center gap-8 h-90">

```ts
const effect = fetchUserEffect('admin')
  |> Effect.map(%, user => user.name)
  |> Effect.retry(%, { times: 3 })
  |> Effect.withSpan(%, 'fetchUser')
```

<div v-click class="pipeline-history">
  <div><b>2015</b>proposal</div>
  <div><b>2017</b>Stage 1</div>
  <div><b>2021</b>Stage 2</div>
  <div class="now"><b>2026</b>Stage 2</div>
</div>

<p class="text-gray-500 text-sm !m-0">
  <a href="https://github.com/tc39/proposal-pipeline-operator">tc39/proposal-pipeline-operator</a>
</p>

</div>

<style>
.pipeline-history {
  display: flex;
  gap: 2.5rem;
  color: #9ca3af;
  font-size: 0.85rem;
}

.pipeline-history > div {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pipeline-history b {
  color: #e5e7eb;
  font-size: 1.25rem;
  font-weight: 600;
}

.pipeline-history .now,
.pipeline-history .now b {
  color: #f87171;
}
</style>

---
clicks: 1
transition: slide-down
---

<!-- Continues the slide before the pipeline-operator detour: same code, the flow picks up at `effect | f | g | h`. -->
<div class="pipe-story">
<div class="code">

````md magic-move {duration:450}
<<< @/snippets/eff-basics.ts#pipe-why-2
````

</div>

<PipeFlow class="flow" :mode="$clicks >= 1 ? 'pipe' : 'operator'" />

</div>

<style>
.pipe-story {
  position: relative;
  display: flex;
  justify-content: center;
  height: 22rem;
  margin-top: 3rem;
}

.pipe-story .code {
  width: 25rem;
}

.pipe-story .code .slidev-code {
  width: 100%;
}

.pipe-story .flow {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2rem;
}
</style>

---
transition: slide-down
---

### Композиция

<div class="flex items-center justify-center h-100">

````md magic-move {duration:450}
<<< @/snippets/eff-basics.ts#compose-nested
<<< @/snippets/eff-basics.ts#compose-pipe
````

</div>

---
clicks: 1
---

<PainsOfTs
  title="better"
  :blurred="[[0,0,0,0],[0,0,0,0]]"
  :colors="[['green','green','green','red'],['green','green','green','green']]"
/>
