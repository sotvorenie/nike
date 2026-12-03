<script setup lang="ts">
import {Swiper, SwiperSlide} from "swiper/vue";
import { Navigation } from 'swiper/modules'

import ProductSliderSectionArrow from "~/components/common/productsSliderSection/ProductSliderSectionArrow.vue";
import ProductCard from "~/components/common/productCard/ProductCard.vue";
import SectionHeader from "~/components/common/SectionHeader.vue";

interface ArrowComponent {
  buttonRef: HTMLButtonElement | null
}

defineProps<{
  title: string
  link?: {label: string; href: string }
  products: ProductPreview[]
}>()

const prevBtnRef = ref<ArrowComponent | null>(null)
const nextBtnRef = ref<ArrowComponent | null>(null)
</script>

<template>

  <section>
    <div class="container">
      <SectionHeader :title="title">
        <template #left>
          <div class="hidden md:flex items-center gap-2.5">
            <ProductSliderSectionArrow direction="left" ref="prevBtnRef"/>
            <ProductSliderSectionArrow direction="right" ref="nextBtnRef"/>
          </div>
        </template>

        <template v-if="link" #right>
          <NuxtLink :to="link.href"
                    class="text-base md:text-xl !font-bold underline"
          >
            {{link.label}}
          </NuxtLink>
        </template>
      </SectionHeader>

      <div class="slider">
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
                    1280: {
                      slidesOffsetBefore: 0,
                      slidesOffsetAfter: 0,
                      slidesPerView: 4,
                    }
                  }"
          >
            <SwiperSlide v-for="product in products"
                         :key="product.id"
            >
              <ProductCard :product="product"/>
            </SwiperSlide>
          </Swiper>
        </ClientOnly>
      </div>
    </div>
  </section>

</template>

<style scoped>
.slider {
  
  @media (max-width: 767px) {
    width: 100vw;
    margin-left: calc(50% - 50vw);
  }
}
</style>