<script setup lang="ts">
import {products} from "~/data/products.ts";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";
</script>

<template>

  <ProductsSliderSection title="NEW ARRIVALS"
                         :link="{label: 'See all items', href: '#'}"
                         :products="products"
  />

</template>