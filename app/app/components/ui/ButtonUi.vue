<script setup lang="ts">
import Icon from "~/components/ui/Icon.vue";

import LoadingIcon from "~/components/icons/LoadingIcon.vue";

withDefaults(
    defineProps<{
      variant?: 'light' | 'dark'
      size?: 'small' | 'default'
      isLoading?: boolean
      isDisabled?: boolean
      hasBorder?: boolean
      isFamilyAccent?: boolean
    }>(), {
      variant: 'light',
      isFamilyAccent: true,
    }
)
</script>

<template>

  <button :class="[
              'recolor-svg relative leading-none',
              variant === 'light' ? 'bg-light text-dark hover:bg-dark hover:text-light' : 'bg-dark text-light hover:bg-light hover:text-dark',
              size ? size === 'small' ? 'h-12.5 md:h-15' : 'h-20' : '',
              hasBorder && 'border',
              isFamilyAccent && 'font-accent',
          ]"
          :disabled="isLoading || isDisabled"
  >
    <Transition name="fade">
      <div v-if="!isLoading" class="h4 uppercase truncate"><slot/></div>
    </Transition>

    <Transition name="fade">
      <Icon v-if="isLoading"
            :name="LoadingIcon"
            :size="30"
            :laptop-size="24"
            class="abs-center"
      />
    </Transition>
  </button>

</template>