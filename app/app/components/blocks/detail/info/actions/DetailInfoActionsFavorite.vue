<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {FavoritesService} from "~/api/favorites/FavoritesService.ts";

import ButtonUi from "~/components/ui/ButtonUi.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";

const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const labelText = computed(() => {
  return product.value?.isLiked ? 'REMOVE TO THE WISHLIST' : 'ADD TO THE WISHLIST'
})

const handleFavorite = async () => {
  if (isLoading.value || !product.value) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    product.value.isLiked
        ? await FavoritesService.dislike({id: product.value.id, signal})
        : await FavoritesService.like({id: product.value.id, signal})

    product.value = {
      ...product.value,
      isLiked: !product.value.isLiked,
    }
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

  <ButtonUi class="border-2 border-dark"
            size="default"
            :is-disabled="isLoading"
            @click="requireAuth(handleFavorite)"
  >
    <template #default>
      <div class="flex-center gap-6">
        <LikeIcon class="text-red w-7.5 h-auto"/>

        <h4 class="font-accent uppercase">{{labelText}}</h4>
      </div>
    </template>
  </ButtonUi>

</template>