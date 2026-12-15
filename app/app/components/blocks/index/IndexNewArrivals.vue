<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();

const {
  data: products,
  refresh: refreshProducts,
} = await useAsyncData(
    'new-arrivals',
    () => ProductService.getProducts()
)

watch(
    () => userStore.isLogged,
    () => refreshProducts(),
)
</script>

<template>

  <ProductsSliderSection title="NEW ARRIVALS"
                         :link="{label: 'See all items', href: '#'}"
                         :products="products?.data?.products ?? []"
  />

</template>