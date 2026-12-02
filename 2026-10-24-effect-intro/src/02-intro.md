---
layout: what-is-effect
dragPos:
  effector-logo: 246,140,427,236
transition: slide-left
---

<div class="col-span-full row-span-1">
  <h2 class="font-bold text-center">Что такое Effect?</h2>
</div>

<div class="col-span-1 row-span-1">
  <h3 v-click="1">Не effector</h3>
</div>
<div class="col-span-1 row-span-1">
  <h3 v-click="2">Экосистема модулей</h3>
</div>
<div class="col-span-1 row-span-1">
  <h3 v-click="3"><span v-mark.circle.orange="4" class="p-4">Система эффектов</span></h3>
</div>

<div>
  <img v-click="[1]" v-drag="'effector-logo'" src="/not-effector.png">
</div>

<div
  v-click="[2, 3]"
  class="col-start-1 col-span-full row-start-3 row-span-1"
>
  <NpmTerminal :start-at="2" />
</div>

<div
  v-click="3"
  class="conspiracy col-start-1 col-span-full row-start-3 row-span-1"
>
  <img src="/effect-conspiracy.jpeg" alt="Мем-доска заговора: тип Effect в центре, вокруг Monad, Functor, Reader, Either, IO и прочее ФП">
</div>

<style>
h3 {
  @apply text-center text-gray-300;
}

.conspiracy {
  display: flex;
  justify-content: center;
  min-height: 0;
}

.conspiracy img {
  height: 95%;
  border-radius: 0.5rem;
}
</style>

---
transition: slide-left
---

### О себе

<v-clicks depth="2">

- <span class="year">2016–2021</span> Робототехника и фриланс
- <span class="year">2021–2025</span> Бакалавриат (Computer Science)
  - Type-checker на Haskell
- <span class="year">2025–н.в.</span> React-разработчик в Т-Банке
- <span class="year">2026–н.в.</span> Пробую Effect и адопчусь к ИИ
  - [effect-tg](https://github.com/grom-dev/effect-tg)
  - Harness (CLI, MCP, …)
- <span class="dim">Дисклеймер:</span> Не продаю Effect

</v-clicks>

<style>
.year {
  @apply text-gray-500 font-mono text-sm mr-2;
}

.dim {
  @apply text-gray-500;
}
</style>
