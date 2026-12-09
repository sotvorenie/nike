<script setup lang="ts">
import {Swiper, SwiperSlide} from "swiper/vue";
import { Navigation } from 'swiper/modules'

import type {ArrowRef} from "~/types/arrow.ts";

import SliderArrow from "~/components/common/SliderArrow.vue";
import ProductCard from "~/components/common/ProductCard.vue";
import SectionHeader from "~/components/common/SectionHeader.vue";

import Skeleton from "~/components/ui/Skeleton.vue";

defineProps<{
  title: string
  link?: {label: string; href: string }
  products: ProductPreview[] | undefined
}>()

const prevBtnRef = ref<ArrowRef | null>(null)
const nextBtnRef = ref<ArrowRef | null>(null)
</script>

<template>

  <section v-if="products?.length">
    <div class="container">
      <SectionHeader :title="title">
        <template #left>
          <div class="hidden md:flex items-center gap-2.5">
            <SliderArrow direction="left" ref="prevBtnRef"/>
            <SliderArrow direction="right" ref="nextBtnRef"/>
          </div>
        </template>

        <template v-if="link" #right>
          <NuxtLink to="/products"
                    class="text-base md:text-xl !font-bold underline"
          >
            {{link.label}}
          </NuxtLink>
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
                      slidesPerView: 2
                    },
                    1023: {
                      slidesOffsetBefore: 0,
                      slidesOffsetAfter: 0,
                      slidesPerView: 3
                    },
                    1280: {
                      slidesOffsetBefore: 0,
                      slidesOffsetAfter: 0,
                      slidesPerView: 4
                    }
                  }"
          >
            <SwiperSlide v-for="product in products"
                         :key="product.id"
            >
              <ProductCard :product="product"/>
            </SwiperSlide>
          </Swiper>

          <template #fallback>
            <div class="container grid grid-cols-[repeat(4,18.75rem)] gap-10">
              <Skeleton v-for="_ in Array.from({length: 4})" class="h-100"/>
            </div>
          </template>
        </ClientOnly>
      </div>
    </div>
  </section>

</template>