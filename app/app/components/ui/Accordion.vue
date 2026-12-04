<script setup lang="ts">
const props = withDefaults(
    defineProps<{
      visibleHeaderIcon?: boolean
      visibleOnlyInMobile?: boolean
      iconTheme?: 'dark' | 'light'
    }>(), {
      visibleHeaderIcon: true,
      visibleOnlyInMobile: false,
      iconTheme: 'light'
    }
)

const {isMobile} = useResponsive()

const isOpen = ref<boolean>(false)

const visibleIcon = computed(() => {
  if (props.visibleOnlyInMobile) {
    return isMobile.value && props.visibleHeaderIcon
  }

  return props.visibleHeaderIcon
})

const visibleContent = computed(() => {
  if (props.visibleOnlyInMobile) {
    return isMobile.value && isOpen.value
  }

  return isOpen.value
})
</script>

<template>

  <div>
    <div class="flex items-center justify-between"
         @click="isOpen = !isOpen"
    >
      <slot name="header"/>

      <div v-if="visibleIcon" class="relative">
        <div :class="[
            'abs-center w-0.5 h-3.5 rounded-sm transition-transform',
            isOpen && 'rotate-90',
            iconTheme === 'dark' ? 'bg-dark' : 'bg-light',
        ]"/>
        <div :class="[
               'abs-center h-0.5 w-3.5 rounded-sm',
               iconTheme === 'dark' ? 'bg-dark' : 'bg-light',
             ]"
        />
      </div>
    </div>

    <div :class="[
             'transition-[grid-template-rows] overflow-hidden min-h-0',
             visibleOnlyInMobile ? 'grid md:block' : 'grid',
             visibleContent ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
         ]"
    >
      <div class="min-h-0">
        <slot name="content"/>
      </div>
    </div>
  </div>

</template>