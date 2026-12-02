---
transition: slide-left
---

<div class="flex items-center justify-center h-full">

<<< @/snippets/fetch-user.ts#initial

</div>

---
transition: slide-up
clicks: 1
---

<PainsOfTs
  title="typescript"
  :blurred="[[1,1,1,1],[0,1,1,1]]"
  :colors="[['gray','gray','gray','gray'],['red','gray','gray','gray']]"
/>

---

```ts {all|3}
async function doStuff() {
  // ...
  const user = await fetchUser('admin')
  //                    ▲
  //                    └── (id: string) => Promise<User>
}
```

<Blurred class="mt-4" :atClicks="[0]">

<<< @/snippets/fetch-user.ts#initial {all|3-4|7-8|all|6|10|all}

</Blurred>

---

### Может скоро TypeScript поможет?

<div class="flex flex-col items-center mx-auto mt-10">
  <img src="/ts-issue.png" class="w-[575px]">
  <img src="/ts-issue-comment.png" class="w-[575px] mt-4">
  <p class="text-gray-500 text-sm">
    TL;DR: нет (<a href="https://github.com/microsoft/TypeScript/issues/13219#issuecomment-1515037604">microsoft/TypeScript#13219</a>)
  </p>
</div>

---

### Решение

<div class="flex flex-col items-center mx-auto mt-6">
  <img src="/tushinskiy-save-the-flow.png" class="w-80%">
  <p class="text-gray-500 text-sm">
    <a href="https://www.youtube.com/watch?v=nwn9YUpYWgw">HolyJS 2025 Autumn, Безупречная обработка ошибок в TypeScript</a>
  </p>
</div>

---
dragPos:
  gopher: 560,191,130,_
transition: slide-up
---

````md magic-move {duration:450}
<<< @/snippets/fetch-user.ts#initial
<<< @/snippets/fetch-user.ts#neverthrow-1
<<< @/snippets/fetch-user.ts#neverthrow-2
<<< @/snippets/fetch-user.ts#neverthrow-3
<<< @/snippets/fetch-user.ts#neverthrow-4
<<< @/snippets/fetch-user.ts#neverthrow-final-go {all|10-12,17-19}
````

<img
  src="/gopher.png"
  class="transition-opacity duration-1000 ease-in"
  v-drag="'gopher'"
  v-click="6"
/>

---
transition: slide-down
---

<div class="flex flex-col items-center justify-center gap-8 h-full">
  <img src="/error-flow-1.png" class="w-120">
  <img v-click src="/error-flow-2.png" class="w-120">
</div>

---
dragPos:
  obviously-monad: 560,157,199,_
---

<<< @/snippets/fetch-user.ts#neverthrow-final-go {10-12,17-19}

<img
  src="/obviously-monad.jpeg"
  class="transition-opacity duration-1000 ease-in"
  v-drag="'obviously-monad'"
  v-click
/>

---

````md magic-move {duration:450}
<<< @/snippets/fetch-user.ts#neverthrow-final-go
<<< @/snippets/fetch-user.ts#neverthrow-final-monad
````

---
transition: slide-up
---

<<< @/snippets/fetch-user.ts#neverthrow-final-monad {6,11,16}

---
transition: slide-left
---

### Генераторы

<div class="split">
<div class="points">
<div class="point">
  <b>function* и yield</b>
  Синтаксис ES2015 (ES6)
</div>
<div v-click="2" class="point">
  <b>Пауза</b>
  Функция выполняется до <code>yield</code> и ждёт следующего <code>next()</code>
</div>
<div v-click="3" class="point">
  <b>Inversion of Control</b>
  Функция спрашивает, а отвечает тот, кто её запускает
</div>
<div v-click="4" class="point is-red">
  <b>Но без типов</b>
  Что придёт в ответ на <code>yield</code>, TypeScript не знает
</div>
</div>
<div>

````md magic-move {at:1, duration:450}
<<< @/snippets/generators.ts#basics-1
<<< @/snippets/generators.ts#basics-2
<<< @/snippets/generators.ts#basics-3
<<< @/snippets/generators.ts#basics-4
<<< @/snippets/generators.ts#basics-5
````

</div>
</div>

---
transition: slide-down
---

### Inversion of Control — с типами

<div class="grid grid-cols-2 gap-4 mt-5">
<div class="flex flex-col gap-4">

<!-- program-2 is repeated so the magic-move holds still on click 2, while Ask appears -->
````md magic-move {at:1, duration:450}
<<< @/snippets/generators.ts#ioc-program-1
<<< @/snippets/generators.ts#ioc-program-2
<<< @/snippets/generators.ts#ioc-program-2
<<< @/snippets/generators.ts#ioc-program-3
````

<div v-click="2">

<<< @/snippets/generators.ts#ioc-ask

</div>
</div>
<div v-click="4">

<<< @/snippets/generators.ts#ioc-run

</div>
</div>

---
transition: slide-down
---

<<< @/snippets/fetch-user.ts#neverthrow-final-monad {6,11,16|all}
