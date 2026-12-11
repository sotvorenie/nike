<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";

const {data: products} = await useAsyncData(
    'similar-products',
    () => ProductService.getProducts()
)
</script>

<template>

  <ProductsSliderSection title="YOU MAY ALSO LIKE"
                         :products="products?.data ?? []"
  />

</template>