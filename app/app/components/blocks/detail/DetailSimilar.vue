<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();

const route = useRoute()

const {data: currentProduct} = useNuxtData<Product>(`product-${route.params.slug}`)

const {
  data: products,
  refresh: refreshProducts,
} = await useAsyncData(
    'similar-products',
    () => ProductService.getProducts()
)

const filteredProducts = computed(() => {
  return products.value?.data.products.filter(product => product.id !== (currentProduct.value?.id ?? -1)) ?? []
})

watch(
    () => userStore.isLogged,
    () => refreshProducts(),
)
</script>

<template>

  <ProductsSliderSection title="YOU MAY ALSO LIKE"
                         :products="filteredProducts"
  />

</template>