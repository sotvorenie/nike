<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {SearchService} from "~/api/search/SearchService.ts";

const {nextSignal} = useAbortableRequest()

defineProps<{
  inFocus: boolean
}>()

const emit = defineEmits<{
  search: []
}>()

const name = defineModel<string>('name')
const isSelected = defineModel<boolean>('isSelected')

const hints = ref<string[]>([])

const handleSearch = (search: string) => {
  isSelected.value = true
  name.value = search
  emit('search')
}

const getHints = async () => {
  if (!name.value) return

  const signal = nextSignal()

  try {
    const response = await SearchService.getHints({name: name.value, signal})
    hints.value = response.data.map(hint => hint.name)
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  }
}

const throttledGetHints = useThrottleFn(getHints, 400)

watch(
    name,
    () => {
      if (!isSelected.value) throttledGetHints()
    }
)
</script>

<template>

  <ul v-if="hints.length && !isSelected && name && inFocus"
      class="absolute z-10 top-[calc(100%_-_6px)] bg-gray-300 w-full px-2 pb-2 pt-4 rounded-b-lg flex flex-col gap-2"
      ref="listRef"
  >
    <li v-for="hint in hints"
        :key="hint"
    >
      <button class="w-full text-left hover:text-red truncate"
             type="button"
             @click="handleSearch(hint)"
      >
        {{hint}}
      </button>
    </li>
  </ul>

</template>