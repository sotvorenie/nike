<script setup lang="ts">
import Icon from "~/components/ui/Icon.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";

const props = withDefaults(
    defineProps<{
      isLiked: boolean
      isLoading: boolean
    }>(), {
      isLiked: false,
      isLoading: true,
    }
)

const emit = defineEmits<{
  like: []
}>()

const titleText = computed(() => {
  return props.isLiked ? 'Удалить из избранного' : 'Добавить в избранное'
})
</script>

<template>

  <button :class="[
             'recolor-svg square-10 flex-center rounded-full border border-gray-200 bg-light',
             isLiked ? 'text-red' : 'text-gray-600 hover:text-red/40',
          ]"
          :disabled="isLoading"
          :title="titleText"
          :aria-label="titleText"
          @click.stop="emit('like')"
          type="button"
  >
    <Icon :name="LikeIcon" :size="20"/>
  </button>

</template>