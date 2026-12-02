<script setup lang="ts">
import Header from "~/components/layouts/Header.vue";
import Footer from "~/components/layouts/Footer.vue";
</script>

<template>

  <Header/>

  <main class="grow flex flex-col gap-25">
    <slot/>
  </main>

  <Footer/>

</template>