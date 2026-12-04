<script setup lang="ts">
import {products} from "~/data/products.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";
</script>

<template>

  <ProductsSliderSection title="YOU MAY ALSO LIKE"
                         :products="products"
  />

</template>