<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {LikeService} from "~/api/like/LikeService.ts";

import ButtonUi from "~/components/ui/ButtonUi.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();
import useAuthModalStore from "~/stores/useAuthModalStore.ts";
const authModalStore = useAuthModalStore();

const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.id}`)

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const labelText = computed(() => {
  return product.value?.isLiked ? 'REMOVE TO THE WISHLIST' : 'ADD TO THE WISHLIST'
})

const handleButton = () => {
  userStore.isLogged ? handleFavorite() : authModalStore.open()
}

const handleFavorite = async () => {
  if (isLoading.value || !userStore.isLogged || !product.value) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    product.value.isLiked
        ? await LikeService.dislike(product.value.id, signal)
        : await LikeService.like(product.value.id, signal)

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
            @click="handleButton"
  >
    <template #default>
      <div class="flex-center gap-6">
        <LikeIcon class="text-red w-7.5 h-auto"/>

        <h4 class="font-accent uppercase">{{labelText}}</h4>
      </div>
    </template>
  </ButtonUi>

</template>