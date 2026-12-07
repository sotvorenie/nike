<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";

const {data} = await useAsyncData(
    'new-arrivals',
    () => ProductService.getProducts()
)

const products = computed(() => data.value?.data ?? [])
</script>

<template>

  <ProductsSliderSection v-if="products.length"
                         title="NEW ARRIVALS"
                         :link="{label: 'See all items', href: '#'}"
                         :products="products"
  />

</template>