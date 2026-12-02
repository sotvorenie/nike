<script setup lang="ts">
import type {Banner} from "~/types/banner.ts";

import IndexBannerBadge from "~/components/blocks/index/IndexBannerBadge.vue";

defineProps<{
  banner: Banner
}>()
</script>

<template>

  <div class="relative bg-green-200 min-h-[47rem] overflow-hidden">
    <div class="container relative h-full py-17.5">
      <h1 class="font-accent text-light uppercase leading-[1.15]">
        {{banner.title}}
      </h1>

      <h1 v-if="banner?.secondTitle"
          class="font-accent text-dark bg-yellow px-10 py-6.5 uppercase w-fit leading-none"
      >
        {{banner.secondTitle}}
      </h1>

      <p v-if="banner?.about"
         class="text-light text-xl font-medium leading-[1.8] mt-7.5 max-w-[33rem]"
      >
        {{banner.about}}
      </p>

      <NuxtLink v-if="banner?.btn?.href"
                :to="banner.btn.href"
                class="block bg-light text-dark px-4 py-5 shadow-[0_4px_14px_0_rgba(74,102,52,0.5)] mt-10 hover:bg-dark hover:!text-light w-fit leading-none"
      >
        <h3 class="font-accent uppercase">
          {{banner.btn.label}}
        </h3>
      </NuxtLink>

      <NuxtImg :src="banner.imageSrc"
               :alt="banner.altImageText"
               format="webp"
               quality="80"
               class="w-[51rem] abs-y right-0 -rotate-[14deg] z-2"
      />
    </div>

    <IndexBannerBadge class="absolute right-[37.5%] top-19"
                      :badge="banner.badge"
    />

    <div class="absolute z-1 bottom-7.5 -right-9 rounded-full bg-yellow w-[43rem] aspect-square"/>

    <div class="absolute bottom-0 right-2 bg-yellow/50 rounded-full w-[13.5rem] aspect-square"/>

    <div class="absolute -bottom-44 -left-20 bg-yellow/50 rounded-full w-[16.5rem] aspect-square"/>
  </div>

</template>