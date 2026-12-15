<script setup lang="ts">
import Like from "~/components/common/Like.vue";

defineProps<{
  product: ProductPreview
  fixMobileHeight?: number
}>()

const previewPositionsClasses = {
  CENTER: 'abs-center',
  BOTTOM: 'bottom-0',
}
</script>

<template>

  <NuxtLink :to="`/products/${product.slug}`"
            class="flex flex-col gap-4 !transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-100"
  >
    <div :class="[
           'w-full relative bg-gray-100 overflow-hidden',
           fixMobileHeight ? 'h-[18.75rem] xs:aspect-square' : 'aspect-square',
         ]"
    >
      <Like class="absolute z-1 top-2.5 left-2.5"
            :product-id="product.id"
            :is-liked="product.isLiked"
      />

      <NuxtImg :src="product.images?.[0]?.url"
               format="webp"
               quality="80"
               placeholder
               loading="lazy"
               :alt="product.name"
               fit="cover"
               :class="['img-contain', previewPositionsClasses[product.images?.[0]?.position ?? 'CENTER']]"
      />
    </div>

    <div class="flex flex-col gap-2">
      <p class="line-clamp-2 h6 !font-bold  text-dark">{{product.name}}</p>
      <p class="h6 text-gray-900  truncate">{{product.category.name}}</p>
      <p class="h6 !font-semibold  text-dark">{{product.price}}€</p>
    </div>
  </NuxtLink>

</template>