<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>

  <div class="flex items-center justify-between flex-wrap gap-x-10 gap-y-2 mb-10 md:mb-17.5">
    <div class="flex items-center gap-10">
      <h3 class="font-accent">{{title}}</h3>

      <slot name="left"/>
    </div>

    <slot name="right"/>
  </div>

</template>