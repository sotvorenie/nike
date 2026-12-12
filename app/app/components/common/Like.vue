<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {FavoritesService} from "~/api/favorites/FavoritesService.ts";

import Icon from "~/components/ui/Icon.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";

const props = withDefaults(
    defineProps<{
      productId: number
      isLiked: boolean
    }>(), {
      isLiked: false,
    }
)

const emit = defineEmits<{
  like: []
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref(false)
const isLiked = ref(props.isLiked)

const titleText = computed(() => {
  return isLiked.value ? 'Remove from favorites' : 'Add to favorites'
})

const handleLike = async () => {
  if (isLoading.value) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    isLiked.value
        ? await FavoritesService.dislike({id: props.productId, signal})
        : await FavoritesService.like({id: props.productId, signal})

    isLiked.value = !isLiked.value
    emit('like')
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
          @click.stop.prevent="requireAuth(handleLike)"
          type="button"
  >
    <Icon :name="LikeIcon" :size="20"/>
  </button>

</template>