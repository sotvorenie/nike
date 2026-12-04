<script setup lang="ts">
import Like from "~/components/common/Like.vue";

defineProps<{
  product: ProductPreview
  fixMobileHeight?: number
}>()

const isLoading = ref(false)

const previewPositionsClasses = {
  center: 'w-full top-[18%]',
  bottom: 'bottom-0 h-full',
}

const handleLike = async () => {

}
</script>

<template>

  <NuxtLink :to="product.detailHref"
            class="flex flex-col gap-4 !transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-100"
  >
    <div :class="[
           'w-full relative bg-gray-100 overflow-hidden',
           fixMobileHeight ? 'h-[18.75rem] xs:aspect-square' : 'aspect-square',
         ]"
    >
      <Like class="absolute z-1 top-2.5 left-2.5"
            :is-loading="isLoading"
            :is-liked="product.isLiked"
            @like="handleLike"
      />

      <NuxtImg :src="product.previewSrc"
               format="webp"
               quality="80"
               placeholder
               loading="lazy"
               :alt="product.name"
               :class="['abs-x', previewPositionsClasses[product.previewPosition ?? 'center']]"
      />
    </div>

    <div class="flex flex-col gap-2">
      <p class="line-clamp-2 h6 !font-bold leading-[1.2] text-dark">{{product.name}}</p>
      <p class="h6 text-gray-900 leading-[1.2] truncate">{{product.section.name}}</p>
      <p class="h6 !font-semibold leading-[1.2] text-dark">{{product.price}}€</p>
    </div>
  </NuxtLink>

</template>