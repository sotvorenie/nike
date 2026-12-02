<script setup lang="ts">

</script>

<template>

  <div class="skeleton"/>

</template>

<style scoped>
.skeleton {
  background-color: var(--gray-700);
  animation: skeleton-load 1.5s infinite ease-in-out;
}

@keyframes skeleton-load {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
</style>