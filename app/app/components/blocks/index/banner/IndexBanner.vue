<script setup lang="ts">
import type {Banner} from "~/types/banner.ts";

import IndexBannerBadge from "~/components/blocks/index/banner/IndexBannerBadge.vue";

defineProps<{
  banner: Banner
}>()
</script>

<template>

  <div class="relative bg-green-200 h-[47.5rem] md:h-[47rem] overflow-hidden">
    <div class="container relative h-full py-16 md:py-17.5 z-3">
      <h1 class="font-accent text-light uppercase leading-none md:leading-[1.15] text-center md:text-left">
        {{banner.title}}
      </h1>

      <h1 v-if="banner?.secondTitle"
          class="font-accent !text-[4.375rem] md:!text-[8.75rem] text-dark bg-yellow px-5 md:px-10 py-3.5 md:py-6.5 uppercase w-fit leading-none mt-4 md:mt-0 mx-auto md:mx-0"
      >
        {{banner.secondTitle}}
      </h1>

      <p v-if="banner?.about"
         class="hidden md:block text-light text-xl font-medium leading-[1.8] mt-7.5 max-w-[33rem]"
      >
        {{banner.about}}
      </p>

      <NuxtLink v-if="banner?.btn?.href"
                :to="banner.btn.href"
                class="abs-x z-1 md:relative md:left-0 md:translate-x-0 bottom-16 md:bottom-0 block bg-light text-dark px-4 py-3 md:py-5 shadow-[0_4px_14px_0_rgba(74,102,52,0.5)] md:mt-10 hover:bg-dark hover:!text-light w-fit leading-none text-nowrap"
      >
        <h3 class="font-accent uppercase">
          {{banner.btn.label}}
        </h3>
      </NuxtLink>

      <NuxtImg :src="banner.imageSrc"
               :alt="banner.altImageText"
               format="webp"
               quality="80"
               class="absolute md:w-[60%] xl:w-[51rem] bottom-[31%] md:bottom-1/6 xl:bottom-auto xl:abs-y left-0 md:left-auto md:right-0 -rotate-[14deg]"
      />
    </div>

    <IndexBannerBadge class="absolute left-8.5 md:left-auto md:right-20 lg:right-[37.5%] top-[34.5%] md:top-19 z-2 -rotate-[18deg] md:rotate-0"
                      :badge="banner.badge"
    />

    <div class="absolute z-1 bottom-37.5 lg:bottom-7.5 right-[18%] md:-right-9 rounded-full bg-yellow w-[18.5rem] lg:w-[43rem] aspect-square"/>

    <div class="absolute bottom-[22%] md:bottom-0 -right-9 md:right-2 bg-yellow/50 rounded-full w-[7.375rem] md:w-[13.5rem] aspect-square"/>

    <div class="absolute bottom-[16%] md:-bottom-44 left-2 md:-left-20 bg-yellow/50 rounded-full w-18 md:w-[16.5rem] aspect-square"/>

    <div class="md:hidden absolute top-[36%] right-[33%] bg-yellow/50 rounded-full w-24.5 aspect-square"/>
  </div>

</template>