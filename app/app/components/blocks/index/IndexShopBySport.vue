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
          <div class="hidden md:flex items-center gap-2.5">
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
                  :slides-per-view="1.22"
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
              <NuxtLink :to="card.href"
                        class="flex flex-col gap-10 w-full h-full"
              >
                <div class="img-container w-full aspect-[320/481] md:aspect-[412/481]">
                  <NuxtImg :src="card.imgSrc"
                           format="webp"
                           quality="80"
                           placeholder
                           loading="lazy"
                           :alt="card.title"
                           class="upscale-in-hover"
                  />
                </div>

                <div class="flex flex-col gap-2.5">
                  <h4 class="font-accent leading-[1.5] uppercase">{{card.title}}</h4>

                  <span class="h6 leading-[1.2] !font-bold">{{card.itemsCount}} items</span>
                </div>
              </NuxtLink>
            </SwiperSlide>
          </Swiper>
        </ClientOnly>
      </div>
    </div>
  </section>

</template>