<script setup lang="ts">
import {Fancybox} from "@fancyapps/ui";

import type {DetailImg} from "~/types/detailImg.ts";

defineProps<{
  images: DetailImg[]
}>()

const gallery = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!gallery.value) return

  Fancybox.bind(
      gallery.value,
      "[data-fancybox='gallery']",
      {
        zoomEffect: true,
      }
  )
})

onBeforeUnmount(() => {
  if (!gallery.value) return

  Fancybox.unbind(
      gallery.value,
      "[data-fancybox='gallery']"
  )
})
</script>

<template>

  <div class="grid grid-cols-2 gap-4 auto-rows-[1fr]" ref="gallery">
    <a v-for="(image, index) in images"
       :key="index"
       :href="image.src"
       :class="[
            'bg-gray-100 relative',
            images.length % 2 === 1 && index === images.length - 1 ? 'col-span-2' : 'aspect-square',
        ]"
       data-fancybox="gallery"
       :data-caption="`Фото ${index + 1}`"
    >
      <NuxtImg :src="image.src"
               format="webp"
               quality="80"
               placeholder
               :class="[
                   image.position === 'center' ? 'abs-center' : 'abs-x bottom-0',
               ]"
      />
    </a>
  </div>

</template>