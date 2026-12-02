<template>
  <div class="slidev-layout w-full h-full px-12 py-8 grid grid-cols-2 grid-rows-1 gap-4">
    <div>
      <slot name="left" />
    </div>
    <div>
      <slot name="right" />
    </div>
  </div>
</template>
