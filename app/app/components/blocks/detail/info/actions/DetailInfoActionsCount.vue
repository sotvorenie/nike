<script setup lang="ts">
const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.id}`)

import SelectUi from "~/components/ui/SelectUi.vue";

const activeSize = inject<Ref<number | null>>('activeSize')
const quantity = inject<Ref<string | null>>('quantity')

const options = computed<Option[]>(() => {
  const length = product.value?.variants.find(variant => variant.id === (activeSize?.value ?? -1))?.count ?? 0
  return Array.from({length}, (_, index) => ({
    label: String(index + 1),
    value: String(index + 1),
  }))
})
</script>

<template>

  <SelectUi v-model="quantity"
            class="w-20"
            placeholder="1"
            :options="options"
            is-absolute
            :is-disabled="!activeSize"
  />

</template>