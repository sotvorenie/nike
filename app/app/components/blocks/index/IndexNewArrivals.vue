<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";

const {data: products} = await useAsyncData(
    'new-arrivals',
    () => ProductService.getProducts()
)
</script>

<template>

  <ProductsSliderSection title="NEW ARRIVALS"
                         :link="{label: 'See all items', href: '#'}"
                         :products="products?.data ?? []"
  />

</template>