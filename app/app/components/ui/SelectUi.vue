<script setup lang="ts">
import ArrowIcon from "~/components/icons/ArrowIcon.vue";

defineProps<{
  placeholder: string
  options: Option[]
  isAbsolute?: boolean
}>()

const emit = defineEmits<{
  select: [option: Option]
}>()

const isOpen = ref<boolean>(false)

const selectRef = ref<HTMLElement | null>(null)

const handleOption = (option: Option) => {
  isOpen.value = false
  emit('select', option)
}

const onClick = (event: MouseEvent): void => {
  if (!selectRef.value?.contains(event.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => window.addEventListener('click', onClick))
onBeforeUnmount(() => window.removeEventListener('click', onClick))
</script>

<template>
  <div :class="[
          'border border-brown-300 transition-colors select-none',
          isAbsolute && 'relative',
          !isOpen && 'hover:bg-gray-100',
       ]"
       ref="selectRef"
  >
    <div
        class="recolor-svg flex-center h-full gap-3 cursor-pointer pl-3 pr-4.5 py-4.5"
        @click="isOpen = !isOpen"
    >
      <span class="h6 !font-semibold">{{ placeholder }}</span>
      <ArrowIcon
          :class="[
            'w-[0.4375rem] transition-transform',
            isOpen ? 'rotate-270' : 'rotate-90',
          ]"
      />
    </div>

    <div v-if="isAbsolute"
         v-show="isOpen"
         class="absolute top-full z-10 bg-white border border-brown-300 border-t-0 w-[calc(100%_+_2px)] -left-[1px]"
    >
      <ul class="flex flex-col gap-2 px-3 pb-4.5">
        <li v-for="option in options"
            :key="option.value"
        >
          <button class="hover:text-red font-medium text-left truncate w-full"
                  :title="option.label"
                  type="button"
                  @click="handleOption(option)"
          >
            {{ option.label }}
          </button>
        </li>
      </ul>
    </div>

    <div v-else
         :class="[
           'grid transition-[grid-template-rows] overflow-hidden min-h-0',
           isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
         ]"
    >
      <div class="min-h-0">
        <ul class="flex flex-col gap-2 px-3 pb-4.5">
          <li v-for="option in options" :key="option.value">
            <button class="hover:text-red font-medium text-left truncate w-full"
                    :title="option.label"
                    type="button"
                    @click="handleOption(option)"
            >
              {{ option.label }}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>