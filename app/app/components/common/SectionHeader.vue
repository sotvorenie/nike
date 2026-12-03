<script setup lang="ts">
defineProps<{
  title: string
  titleCenterInMobile?: boolean
}>()
</script>

<template>

  <div :class="[
            'flex items-center flex-wrap gap-x-10 gap-y-2 mb-10 lg:mb-17.5',
            titleCenterInMobile ? 'justify-center md:justify-between' : 'justify-between',
        ]"
  >
    <div class="flex items-center gap-10">
      <h3 class="font-accent uppercase text-center">{{title}}</h3>

      <slot name="left"/>
    </div>

    <slot name="right"/>
  </div>

</template>