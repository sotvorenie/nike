<script setup lang="ts">
import {onBeforeUnmount, onMounted} from "vue";

const props = withDefaults(
    defineProps<{
      closeVisible?: boolean
      size?: number
      isClosable?: boolean
    }>(), {
      closeVisible: true,
      size: 400,
      isClosable: true,
    }
)

const isVisible = defineModel<boolean>({default: false})

useHead({
  htmlAttrs: {
    class: computed(() => isVisible.value && 'is-lock'),
  },
})

const open = () => {
  isVisible.value = true
}

const close = () => {
  if (!props.isClosable) return
  isVisible.value = false
}

const handleEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape') close()
}

onMounted(() => document.addEventListener('keydown', handleEsc))
onBeforeUnmount(() => document.removeEventListener('keydown', handleEsc))
</script>

<template>

  <slot name="activator" :open="open" :close="close"/>

  <Transition name="fade">
    <Teleport to="body">
      <div v-if="isVisible"
           class="fixed inset-0 z-[10000] flex-center bg-dark/40 backdrop-blur-[5px]"
           @click="close"
      >
        <div class="relative bg-light rounded-medium w-full mx-5 max-h-[70vh] flex flex-col"
             :style="{maxWidth: `${(size ?? 400) / 16}rem`}"
             @click.stop
        >
          <div class="overflow-y-auto p-5">
            <slot name="default" :close="close"/>
          </div>

          <button v-if="closeVisible"
                  class="square-7 flex-center absolute -top-3 -right-3 rounded-full bg-gray-100 z-10"
                  type="button"
                  title="Close"
                  aria-label="Close"
                  @click="close"
          >
            <span class="abs-center w-4 h-0.5 bg-dark -rotate-45"/>
            <span class="abs-center w-4 h-0.5 bg-dark rotate-45"/>
          </button>
        </div>
      </div>
    </Teleport>
  </Transition>

</template>