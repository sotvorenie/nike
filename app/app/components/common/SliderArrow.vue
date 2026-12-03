<script setup lang="ts">
import ArrowIcon from "~/components/icons/ArrowIcon.vue";

defineProps<{
  direction: 'left' | 'right'
}>()

const buttonRef = ref<HTMLButtonElement | null>(null)

defineExpose({
  buttonRef,
})
</script>

<template>

  <button :class="[
            'recolor-svg square-13 hidden md:flex-center rounded-full border-[2px] border-gray-500 text-gray-500 pr-1 hover:text-red hover:border-red',
            direction === 'right' && 'rotate-180',
          ]"
          type="button"
          ref="buttonRef"
  >
    <ArrowIcon/>
  </button>

</template>