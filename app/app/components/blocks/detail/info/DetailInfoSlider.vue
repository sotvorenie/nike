<script setup lang="ts">
import {Swiper, SwiperSlide} from "swiper/vue";
import {Pagination} from "swiper/modules";
import {Fancybox} from "@fancyapps/ui";

const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

const images = computed(() => {
  return product.value?.images ?? []
})

const slider = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!slider.value) return

  Fancybox.bind(
      slider.value,
      "[data-fancybox='gallery']",
      {
        zoomEffect: true,
        placeFocusBack: false,
      }
  )
})

onBeforeUnmount(() => {
  if (!slider.value) return

  Fancybox.unbind(
      slider.value,
      "[data-fancybox='gallery']"
  )
})
</script>

<template>

  <div class="fullwidth-slider" ref="slider">
    <Swiper class="detail-slider"
            :modules="[Pagination]"
            pagination
            :speed="500"
            :slides-per-view="1"
            :breakpoints="{
            490: {
              slidesPerView: 2,
              spaceBetween: 20,
            }
          }"
    >
      <SwiperSlide v-for="(image, index) in images"
                   :key="index"
                   class="aspect-[430/450] md:aspect-square"
      >
        <a :href="image.url"
           data-fancybox="gallery"
           :data-caption="`Фото ${index + 1}`"
           class="block w-full h-full bg-gray-100 relative"
        >
          <NuxtImg :src="image.url"
                   format="webp"
                   quality="80"
                   placeholder
                   :class="[
                       'img-contain',
                       image.position === 'CENTER' ? 'abs-center' : 'abs-x bottom-0',
                   ]"
          />
        </a>
      </SwiperSlide>
    </Swiper>
  </div>

</template>

<style scoped>
.detail-slider {
  --swiper-pagination-bottom: 1.25rem;
  --swiper-pagination-bullet-horizontal-gap: 0.5rem;
  --swiper-pagination-bullet-width: 1rem;
  --swiper-pagination-bullet-height: 1rem;
  --swiper-pagination-bullet-border-radius: 50%;
  --swiper-pagination-color: var(--gray-700);
  --swiper-pagination-bullet-inactive-color: var(--gray-400);
  --swiper-pagination-bullet-inactive-opacity: 1;
}
</style>