<script setup lang="ts">

</script>

<template>

  <div class="flex flex-col gap-4 lg:gap-10">
    <h3 class="font-accent font-medium uppercase"><slot name="title"/></h3>

    <p class="h6 leading-[1.8] font-medium"><slot name="text"/></p>
  </div>

</template>