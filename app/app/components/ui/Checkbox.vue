<script setup lang="ts">
defineProps<{
  size?: number
}>()

const isChecked = defineModel('isChecked', { type: Boolean, default: false })
</script>

<template>
  <label class="flex items-center gap-4 cursor-pointer">
    <span class="flex items-center h-5 md:h-4">
      <input
          type="checkbox"
          v-model="isChecked"
          class="peer sr-only"
      />
      <span
          class="shrink-0 text-xs rounded-sm border border-[#8D8C8C] bg-surface flex items-center justify-center transition-colors peer-checked:bg-red text-white select-none peer-checked:border-red"
          :class="[!size && 'w-5 h-5 md:w-4 md:h-4']"
          :style="size ? { width: `${size}px`, height: `${size}px` } : undefined"
      >
        <span v-if="isChecked" class="text-2xl">✓</span>
      </span>
    </span>
  </label>
</template>