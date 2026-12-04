<script setup lang="ts">
import type {DetailImg} from "~/types/detailImg.ts";

defineProps<{
  images: DetailImg[]
}>()
</script>

<template>

  <div class="grid grid-cols-2 gap-4 auto-rows-[1fr]">
    <div v-for="(image, index) in images"
         :key="index"
         :class="[
             'bg-gray-100 relative',
             images.length % 2 === 1 && index === images.length - 1 ? 'col-span-2' : 'aspect-square',
         ]"
    >
      <NuxtImg :src="image.src"
               format="webp"
               quality="80"
               placeholder
               :class="[
                   image.position === 'center' ? 'abs-center' : 'abs-x bottom-0',
               ]"
      />
    </div>
  </div>

</template>