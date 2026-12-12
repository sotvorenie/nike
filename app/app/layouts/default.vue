<script setup lang="ts">
import Header from "~/components/layouts/Header.vue";
import Footer from "~/components/layouts/footer/Footer.vue";

import User from "~/components/blocks/user/User.vue";

import TopMessage from "~/components/ui/TopMessage.vue";
</script>

<template>

  <User/>

  <TopMessage/>

  <Header/>

  <main class="grow">
    <slot/>
  </main>

  <Footer/>

</template>