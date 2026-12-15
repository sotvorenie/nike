<script setup lang="ts">
const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

import SelectUi from "~/components/ui/SelectUi.vue";

const activeVariant = inject<Ref<ProductVariant | null>>('activeVariant')
const quantity = inject<Ref<string>>('quantity')

const options = computed<Option[]>(() => {
  const length = product.value?.variants.find(variant => variant.id === (activeVariant?.value?.id ?? -1))?.count ?? 0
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
            :is-disabled="!activeVariant || !options.length"
  />

</template>