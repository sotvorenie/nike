<script setup lang="ts">
defineProps<{
  title: string
}>()

defineOptions({
  inheritAttrs: false
})

const value = defineModel<string>()
</script>

<template>

  <label class="input relative block">
    <span class="absolute bg-light leading-none -top-2.5 left-2.5 px-1 font-medium">
      {{title}}
    </span>

    <input class="w-full bg-dark-15 rounded-lg border border-current px-2.5 py-3.5 focus:border-accent hover:border-accent"
           v-model="value"
           v-bind="$attrs"
    >
  </label>

</template>