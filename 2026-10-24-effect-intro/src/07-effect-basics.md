---
transition: slide-up
---

<PainsOfTs
  title="better"
  :blurred="[[0,0,0,0]]"
  :colors="[['gray','gray','gray','gray']]"
/>

---
layout: center
transition: slide-up
---

<EffectSignature :params="1" highlight="A" />

---
title: Создаём и запускаем эффекты
transition: slide-left
---

<h3><SwapWord :words="['Создаём', 'Запускаем']" :index="$clicks >= 4 ? 1 : 0" /> эффекты</h3>

<div class="flex items-center justify-center h-90">

````md magic-move {duration:400}
<<< @/snippets/eff-basics.ts#create-1
<<< @/snippets/eff-basics.ts#create-2
<<< @/snippets/eff-basics.ts#create-3
<<< @/snippets/eff-basics.ts#create-4
<<< @/snippets/eff-basics.ts#create-run-1
<<< @/snippets/eff-basics.ts#create-run-2
<<< @/snippets/eff-basics.ts#create-run-3
<<< @/snippets/eff-basics.ts#create-run-4
````

</div>

---
transition: slide-left
clicks: 4
---

### Promise vs. Effect

<div class="relative h-100">

<div v-click.hide="1" class="absolute inset-0 flex items-center justify-center">

<<< @/snippets/eff-basics.ts#lazy

</div>

<div v-click="1" class="absolute inset-0 flex items-center">
  <PromiseVsEffect :start-at="1" />
</div>

</div>

---
transition: slide-left
---

### `Effect.gen`

<div class="flex items-center justify-center h-100">

````md magic-move {duration:450}
<<< @/snippets/eff-basics.ts#program-0
<<< @/snippets/eff-basics.ts#program-1
<<< @/snippets/eff-basics.ts#program-2
<<< @/snippets/eff-basics.ts#program-3
````

</div>

---
transition: slide-down
---

<div class="flex items-center justify-center h-full">

````md magic-move {duration:450}
<<< @/snippets/fetch-user.ts#initial
<<< @/snippets/eff-basics.ts#effectify-0
<<< @/snippets/eff-basics.ts#effectify-1
<<< @/snippets/eff-basics.ts#effectify-2
<<< @/snippets/eff-basics.ts#effectify-3
<<< @/snippets/eff-basics.ts#effectify-4
<<< @/snippets/eff-basics.ts#effectify-5
````

</div>
