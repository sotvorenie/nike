<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();

const {
  data: products,
  refresh: refreshProducts,
} = await useAsyncData(
    'similar-products',
    () => ProductService.getProducts()
)

watch(
    () => userStore.isLogged,
    () => refreshProducts(),
)
</script>

<template>

  <ProductsSliderSection title="YOU MAY ALSO LIKE"
                         :products="products?.data ?? []"
  />

</template>