<script setup lang="ts">
import {indexAboutData} from "~/data";

import ButtonUi from "~/components/ui/ButtonUi.vue";
</script>

<template>

  <section>
    <div class="bg-green-100/20">
      <div class="container py-10 md:py-17.5 grid md:grid-cols-2 gap-10 lg:gap-32">
        <div v-for="column in indexAboutData"
             :key="column.id"
             class="flex flex-col gap-4 lg:gap-10"
        >
          <h3 class="font-accent font-medium uppercase">{{column.title}}</h3>

          <p class="h6 leading-[1.8] font-medium">{{column.text}}</p>
        </div>
      </div>
    </div>

    <div class="bg-yellow">
      <div class="container py-10 md:py-11.5 flex-center flex-col md:flex-row gap-4 md:gap-8">
        <h4 class="font-accent text-center">JOIN OUR NIKE CLUB AND GET 15% OFF</h4>

        <ButtonUi size="small" class="px-7.5">
          SIGNUP FOR FREE!
        </ButtonUi>
      </div>
    </div>
  </section>

</template>