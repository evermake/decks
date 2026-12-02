---
transition: slide-up
clicks: 1
---

<PainsOfTs
  title="better"
  :blurred="[[0,0,0,0],[0,0,0,0]]"
  :colors="[['green','red','gray','gray'],['green','green','red','gray']]"
/>

---
transition: slide-left
---

<div class="abort-split flex items-center justify-center gap-4 h-full -mx-8">
<div>

<<< @/snippets/eff-interrupt.ts#abort-user

</div>
<div>

````md magic-move {duration:450}
<<< @/snippets/eff-interrupt.ts#abort-net-0
<<< @/snippets/eff-interrupt.ts#abort-net-1
````

</div>
</div>

<style>
/* Two columns (~66 + ~42 chars): shrink the code a bit so both fit. */
.abort-split .slidev-code {
  font-size: 11px !important;
  line-height: 1.45 !important;
}
</style>

---
title: Прерываем
transition: slide-down
---

<h3>Прерываем <SwapWord :words="['по таймауту', 'проигравших', 'соседей']" :index="$clicks >= 2 ? 2 : $clicks >= 1 ? 1 : 0" /></h3>

<div class="flex justify-center mt-4">

````md magic-move {duration:400}
<<< @/snippets/eff-interrupt.ts#use-1
<<< @/snippets/eff-interrupt.ts#use-2
<<< @/snippets/eff-interrupt.ts#use-3
````

</div>
