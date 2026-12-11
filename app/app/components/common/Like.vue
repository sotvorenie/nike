<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {LikeService} from "~/api/like/LikeService.ts";

import Icon from "~/components/ui/Icon.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();
import useAuthModalStore from "~/stores/useAuthModalStore.ts";
const authModalStore = useAuthModalStore()

const props = withDefaults(
    defineProps<{
      productId: number
      isLiked: boolean
    }>(), {
      isLiked: false,
    }
)

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref(false)
const isLiked = ref(props.isLiked)

const titleText = computed(() => {
  return isLiked.value ? 'Удалить из избранного' : 'Добавить в избранное'
})

const handleButton = () => {
  userStore.isLogged ? handleLike() : authModalStore.open()
}

const handleLike = async () => {
  if (isLoading.value || !userStore.isLogged) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    isLiked.value
        ? await LikeService.dislike(props.productId, signal)
        : await LikeService.like(props.productId, signal)

    isLiked.value = !isLiked.value
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

watch(
    () => props.isLiked,
    (val) => isLiked.value = val,
)
</script>

<template>

  <button :class="[
             'recolor-svg square-10 flex-center rounded-full border border-gray-200 bg-light',
             isLiked ? 'text-red' : 'text-gray-600 hover:text-red/40',
          ]"
          :disabled="isLoading"
          :title="titleText"
          :aria-label="titleText"
          @click.stop.prevent="handleButton"
          type="button"
  >
    <Icon :name="LikeIcon" :size="20"/>
  </button>

</template>