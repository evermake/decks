---
transition: slide-up
clicks: 2
---

<PainsOfTs
  title="typescript"
  :blurred="[[0,1,1,1],[0,1,1,1],[0,0,1,1]]"
  :colors="[['red','gray','gray','gray'],['green','gray','gray','gray'],['green','red','gray','gray']]"
/>

---
transition: slide-up
dragPos:
  gopher: 60,300,130,_
---

### Dependency Injection

<div class="split">
<div class="points" :class="{ 'hold-1': $clicks === 2 }">
<div v-click="1" class="point">
  <b>Аргументы</b>
  <div class="pro">просто, type-safe, без магии</div>
  <div v-click="2" class="con">arg-drilling</div>
</div>
</div>
<div>

````md magic-move {at:1, duration:450}
<<< @/snippets/pain-di.ts#initial {2-3}
<<< @/snippets/pain-di.ts#arguments-1
<<< @/snippets/pain-di.ts#arguments-2
````

</div>
</div>

<img
  src="/gopher.png"
  class="transition-opacity duration-1000 ease-in"
  style="scale: -1 1"
  v-drag="'gopher'"
  v-click="2"
/>

---
transition: slide-down
---

<div class="flex flex-col items-center justify-center h-full">
  <img src="/react-prop-drilling.png" class="h-100 rounded-xl">
  <p class="text-gray-500 text-sm">
    <a href="https://react.dev/learn/passing-data-deeply-with-context">react.dev: Passing Data Deeply with Context</a>
  </p>
</div>

---
transition: slide-down
clicksStart: 2
---

### Dependency Injection

<!-- Continues the slide before the prop-drilling picture: `clicksStart: 2` opens it where that one ended, with the first point fully shown. -->
<div class="split">
<div class="points" :class="{ 'hold-1': $clicks === 2 }">
<div v-click="1" class="point">
  <b>Аргументы</b>
  <div class="pro">просто, type-safe, без магии</div>
  <div class="con">arg-drilling</div>
</div>
<div v-click="3" class="point">
  <b>Глобальные переменные</b>
  <div class="pro">ничего не надо передавать</div>
  <div class="con">неявные зависимости, ...</div>
</div>
<div v-click="4" class="point">
  <b>Service locator</b>
  <div class="pro">легко подменить</div>
  <div class="con">ошибки — только в рантайме</div>
</div>
<div v-click="5" class="point">
  <b>Декораторы</b>
  <div class="pro">всё связывает контейнер</div>
  <div class="con">магия, ошибки в рантайме</div>
</div>
</div>
<div>

````md magic-move {at:3, duration:450}
<<< @/snippets/pain-di.ts#arguments-2
<<< @/snippets/pain-di.ts#globals
<<< @/snippets/pain-di.ts#service-locator
<<< @/snippets/pain-di.ts#decorators
````

</div>
</div>
