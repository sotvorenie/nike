<script setup lang="ts">
import Header from "~/components/layouts/Header.vue";
import Footer from "~/components/layouts/Footer.vue";
</script>

<template>

  <Header/>

  <main class="grow">
    <slot/>
  </main>

  <Footer/>

</template>