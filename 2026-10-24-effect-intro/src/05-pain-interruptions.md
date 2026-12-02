---
transition: slide-up
clicks: 2
---

<PainsOfTs
  title="typescript"
  :blurred="[[0,0,1,1],[0,0,1,1],[0,0,0,1]]"
  :colors="[['green','red','gray','gray'],['green','yellow','gray','gray'],['green','yellow','red','gray']]"
/>

---
transition: slide-down
---

### Interruptions

<div class="split">
<div class="points" :class="{ 'hold-2': $clicks === 3 }">
<div v-click="1" class="point">
  <b>Promise нельзя отменить</b>
  проигравшие в <code>Promise.race</code> сами не остановятся
</div>
<div v-click="2" class="point">
  <b>AbortSignal — вручную</b>
  arg-drilling; легко забыть
</div>
<div v-click="4" class="point">
  <b>Отмена соседей — вручную</b>
  упал один — остальные работают дальше
</div>
</div>
<div>

````md magic-move {at:1, duration:450}
<<< @/snippets/pain-interrupt.ts#initial
<<< @/snippets/pain-interrupt.ts#race
<<< @/snippets/pain-interrupt.ts#timeout-signal
<<< @/snippets/pain-interrupt.ts#signal
<<< @/snippets/pain-interrupt.ts#all
````

</div>
</div>
