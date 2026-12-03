<script setup lang="ts">

import SectionHeader from "~/components/common/SectionHeader.vue";
import {newCollection} from "~/data";
</script>

<template>

  <section>
    <div class="container">
      <SectionHeader title="Our new collection"/>

      <ul class="grid md:grid-cols-2 gap-x-10 gap-y-12">
        <li v-for="card in newCollection"
            :key="card.id"
            class="flex flex-col gap-6 md:gap-4"
        >
          <div class="img-container aspect-square md:aspect-auto">
            <NuxtImg :src="card.imgSrc"
                     format="webp"
                     quality="80"
                     placeholder
                     loading="lazy"
                     :alt="card.title"
                     class="upscale-in-hover"
            />
          </div>

          <div class="flex flex-col gap-6 md:gap-4">
            <h4 class="font-accent uppercase">{{card.title}}</h4>

            <p class="h6 leading-[1.4]">{{card.about}}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>

</template>