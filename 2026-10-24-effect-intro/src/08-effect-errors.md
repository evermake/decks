---
transition: slide-up
clicks: 1
---

<PainsOfTs
  title="better"
  :blurred="[[0,0,0,0],[0,0,0,0]]"
  :colors="[['gray','gray','gray','gray'],['red','gray','gray','gray']]"
/>

---
layout: center
transition: slide-up
---

<EffectSignature :params="2" highlight="E" />

---
transition: slide-left
---

<div class="flex items-center justify-center h-full">

<<< @/snippets/eff-errors.ts#signatures {all|2-3|5-6|8-9}

</div>

---
title: Создаём и обрабатываем ошибки
transition: slide-left
---

<h3><SwapWord :words="['Создаём', 'Получаем', 'Обрабатываем']" :index="$clicks >= 6 ? 2 : $clicks >= 4 ? 1 : 0" /> ошибки</h3>

<div class="flex items-center justify-center h-90">
<div class="w-140">

````md magic-move {duration:400}
<<< @/snippets/eff-errors.ts#ech-1
<<< @/snippets/eff-errors.ts#ech-2
<<< @/snippets/eff-errors.ts#ech-3
<<< @/snippets/eff-errors.ts#ech-4
<<< @/snippets/eff-errors.ts#ech-run-1
<<< @/snippets/eff-errors.ts#ech-run-2
<<< @/snippets/eff-errors.ts#ech-catch-1
<<< @/snippets/eff-errors.ts#ech-catch-2
````

</div>
</div>

---
transition: fade
---

<div class="flex items-center justify-center h-full">

````md magic-move {duration:450}
<<< @/snippets/eff-errors.ts#fx-0
<<< @/snippets/eff-errors.ts#fx-1
<<< @/snippets/eff-errors.ts#fx-2
<<< @/snippets/eff-errors.ts#fx-3
<<< @/snippets/eff-errors.ts#fx-5 {*|3,5,7,9,12-13,19,23}
````

</div>

---
layout: code-two-side
transition: slide-down
---

::left::

<<< @/snippets/fetch-user.ts#neverthrow-vs-effect {all|1,6-9,12,16,20}{at:1}

::right::

<<< @/snippets/eff-errors.ts#gen-vs-neverthrow {all|1,6-9,12,16,20}{at:1}

<style>
/* Two ~60-char columns side by side: shrink the code a bit so it fits. */
.slidev-code {
  font-size: 10.5px !important;
  line-height: 1.5 !important;
}
</style>
