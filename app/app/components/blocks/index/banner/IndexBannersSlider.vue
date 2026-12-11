<script setup lang="ts">
import {Swiper, SwiperSlide} from "swiper/vue";
import {Pagination, Autoplay} from "swiper/modules";

import {indexBannersData} from "~/data";

import IndexBanner from "~/components/blocks/index/banner/IndexBanner.vue";

import Skeleton from "~/components/ui/Skeleton.vue";

const autoPlayDelay = 4000
</script>

<template>

  <section>
    <ClientOnly>
      <Swiper class="banner-swiper"
              :modules="[Pagination, Autoplay]"
              :slides-per-view="1"
              pagination
              loop
              :autoplay="{
                delay: autoPlayDelay,
              }"
              :speed="1000"
              :style="{ '--autoplay-delay': `${autoPlayDelay + 1000}ms` }"
      >
        <SwiperSlide v-for="banner in indexBannersData"
                     :key="banner.id"
        >
          <IndexBanner :banner="banner"/>
        </SwiperSlide>
      </Swiper>

      <template #fallback>
        <Skeleton class="h-[47rem]"/>
      </template>
    </ClientOnly>
  </section>

</template>

<style scoped lang="scss">
.banner-swiper {
  --autoplay-delay: 4000ms;

  --swiper-pagination-bottom: 2.5rem;
  --swiper-pagination-bullet-horizontal-gap: 0.625rem;
  --swiper-pagination-bullet-width: 2.5rem;
  --swiper-pagination-bullet-height: 0.375rem;
  --swiper-pagination-bullet-border-radius: 10px;
  --swiper-pagination-bullet-inactive-color: var(--light);
  --swiper-pagination-bullet-inactive-opacity: 0.4;

  @media (max-width: 767px) {
    --swiper-pagination-bottom: 1.375rem;
    --swiper-pagination-bullet-horizontal-gap: 0.3125rem;
    --swiper-pagination-bullet-width: 1.25rem;
    --swiper-pagination-bullet-height: 0.375rem;
    --swiper-pagination-bullet-border-radius: 10px;
    --swiper-pagination-bullet-inactive-color: var(--light);
    --swiper-pagination-bullet-inactive-opacity: 0.4;
  }
}

:deep(.swiper-pagination-bullet-active) {
  background-color: color-mix(in srgb, var(--light) 40%, transparent);
  position: relative;
  overflow: hidden;
}
:deep(.swiper-pagination-bullet-active::before) {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 0;
  background: var(--light);
  animation: fill-progress-width var(--autoplay-delay, 4000ms) linear forwards;
}

@keyframes fill-progress-width {
  from {
    width: 0;
  }
  to {
    width: 100%;
  }
}
</style>