<script setup lang="ts">
import ArrowIcon from "~/components/icons/ArrowIcon.vue";

defineProps<{
  placeholder: string
  options: Option[]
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

  <div class="border border-brown-300 transition-colors hover:bg-gray-100 select-none"
       ref="selectRef"
  >
    <div class="recolor-svg flex items-center gap-3 cursor-pointer pl-3 pr-4.5 py-4.5"
         @click="isOpen = !isOpen"
    >
      <span class="h6 !font-semibold">{{placeholder}}</span>

      <ArrowIcon :class="[
                     'w-[0.4375rem] transition-transform',
                     isOpen ? 'rotate-270' : 'rotate-90',
                 ]"
      />
    </div>

    <div :class="[
             'grid transition-[grid-template-rows] overflow-hidden min-h-0',
             isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
         ]"
    >
      <div class="min-h-0">
        <ul class="flex flex-col gap-2 px-3 pb-4.5">
          <li v-for="option in options"
              :key="option.value"
          >
            <button class="hover:text-red font-medium"
                    type="button"
                    @click="handleOption(option)"
            >
              {{option.label}}
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>

</template>