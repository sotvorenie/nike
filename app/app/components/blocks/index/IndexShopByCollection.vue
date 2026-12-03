<script setup lang="ts">
import {shopByCollection} from "~/data";

import SectionHeader from "~/components/common/SectionHeader.vue";

import ButtonUi from "~/components/ui/ButtonUi.vue";

const {isMobile} = useResponsive()
</script>

<template>

  <section>
    <div class="container">
      <SectionHeader title="Shop by collection" title-center-in-mobile/>

      <ul class="grid md:grid-cols-3 gap-10 md:gap-0">
        <li v-for="card in shopByCollection"
            :key="card.id"
            class="relative flex flex-col items-center gap-6"
        >
          <NuxtLink :to="card.href"
                    class="block img-container grow w-full"
          >
            <NuxtImg :src="card.imgSrc"
                     format="webp"
                     quality="80"
                     placeholder
                     loading="lazy"
                     :alt="card.title"
                     class="transition-transform duration-500 hover:scale-105 will-change-transform"
            />
          </NuxtLink>

          <div class="flex flex-col gap-6">
            <h4 class="inline md:hidden text-center font-accent leading-none">{{card.title}}</h4>

            <ButtonUi class="md:!abs-x md:bottom-15 h-16 px-9 w-fit"
                      :variant="isMobile ? 'dark' : 'light'"
            >
              {{isMobile ? 'Shop now' : card.title}}
            </ButtonUi>
          </div>
        </li>
      </ul>
    </div>
  </section>

</template>