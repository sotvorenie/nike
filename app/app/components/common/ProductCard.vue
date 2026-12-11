<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {LikeService} from "~/api/like/LikeService.ts";

import {useAbortableRequest} from "~/composables/useAbortableRequest.ts";

import Like from "~/components/common/Like.vue";

const props = defineProps<{
  product: ProductPreview
  fixMobileHeight?: number
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref(false)
const isLiked = ref(props.product.isLiked)

const previewPositionsClasses = {
  CENTER: 'abs-center',
  BOTTOM: 'bottom-0',
}

const handleLike = async () => {
  isLoading.value = true
  const signal = nextSignal()

  try {
    const productId = props.product.id

    isLiked.value ? await LikeService.dislike(productId, signal) : await LikeService.like(productId, signal)
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}
</script>

<template>

  <NuxtLink :to="`/products/${product.id}`"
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
      <p class="h6 text-gray-900  truncate">{{product.section.name}}</p>
      <p class="h6 !font-semibold  text-dark">{{product.price}}€</p>
    </div>
  </NuxtLink>

</template>