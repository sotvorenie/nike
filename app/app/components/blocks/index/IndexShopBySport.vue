<script setup lang="ts">
import {Swiper, SwiperSlide} from "swiper/vue";
import {Navigation} from "swiper/modules";

import type {ArrowRef} from "~/types/arrow.ts";

import {indexShopBySportData} from "~/data";

import SectionHeader from "~/components/common/SectionHeader.vue";
import SliderArrow from "~/components/common/SliderArrow.vue";

const prevBtnRef = ref<ArrowRef | null>(null)
const nextBtnRef = ref<ArrowRef | null>(null)
</script>

<template>

  <section>
    <div class="container">
      <SectionHeader title="Shop by sport">
        <template #left>
          <div class="flex items-center gap-2.5">
            <SliderArrow direction="left" ref="prevBtnRef"/>
            <SliderArrow direction="right" ref="nextBtnRef"/>
          </div>
        </template>
      </SectionHeader>

      <div class="fullwidth-slider">
        <ClientOnly>
          <Swiper :modules="[Navigation]"
                  :navigation="{
                    prevEl: prevBtnRef?.buttonRef,
                    nextEl: nextBtnRef?.buttonRef
                  }"
                  :space-between="40"
                  :speed="500"
                  :slides-offset-before="20"
                  :slides-offset-after="20"
                  :slides-per-view="1.35"
                  :breakpoints="{
                    767: {
                      slidesOffsetBefore: 0,
                      slidesOffsetAfter: 0,
                      slidesPerView: 2,
                    },
                    1023: {
                      slidesOffsetBefore: 0,
                      slidesOffsetAfter: 0,
                      slidesPerView: 3,
                    },
                  }"
          >
            <SwiperSlide v-for="card in indexShopBySportData"
                         :key="card.id"
            >
              <div class="img-container w-full aspect-[412/481]">
                <NuxtImg :src="card.imgSrc"
                         format="webp"
                         quality="80"
                         placeholder
                         loading="lazy"
                         :alt="card.title"
                />
              </div>
            </SwiperSlide>
          </Swiper>
        </ClientOnly>
      </div>
    </div>
  </section>

</template>