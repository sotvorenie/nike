<script setup lang="ts">
import {Fancybox} from "@fancyapps/ui";

const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

const gallery = ref<HTMLElement | null>(null)

const images = computed(() => {
  return product.value?.images ?? []
})

const getPositionClass = (index: number) => {
  if (images.value.length === 1) return 'aspect-square'
  return images.value.length % 2 === 1 && index === images.value.length - 1
      ? 'col-span-2'
      : 'aspect-square'
}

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
       :key="image.id"
       :href="image.url"
       :class="[
            'bg-gray-100 relative',
            getPositionClass(index),
        ]"
       data-fancybox="gallery"
       :data-caption="`Фото ${index + 1}`"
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
  </div>

</template>