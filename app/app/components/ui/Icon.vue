<script setup lang="ts">
defineProps<{
  name: Component
  size: number
  mobileSize?: number
  recolor?: boolean
}>()
</script>

<template>

  <i :class="[
        'flex-center icon-box',
        recolor && 'recolor-svg'
     ]"
  >
    <Component :is="name" :style="{
      '--desk-sz': `${size / 16}rem`,
      '--mob-sz': `${(mobileSize || size) / 16}rem`,
    }"/>
  </i>

</template>

<style scoped>
.icon-box svg {
  --mob-sz: 20px;
  --desk-sz: 20px;

  width: var(--mob-sz) !important;
  min-width: var(--mob-sz) !important;
  height: var(--mob-sz) !important;
  min-height: var(--mob-sz) !important;
}

@media (min-width: 1023px) {
  .icon-box svg {
    min-width: var(--desk-sz) !important;
    width: var(--desk-sz) !important;
    height: var(--desk-sz) !important;
    min-height: var(--desk-sz) !important;
  }
}
</style>