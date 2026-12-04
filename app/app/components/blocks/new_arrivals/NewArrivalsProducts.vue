<script setup lang="ts">
import {products} from "~/data/products.ts";

import ProductCard from "~/components/common/ProductCard.vue";
</script>

<template>

  <section>
    <div class="container">
      <div class="flex items-center justify-between gap-10 text-brown-200 mb-10 lg:mb-20">
        <p class="h6 !font-bold">12 PRODUCTS</p>

        <button class="underline font-bold hover:text-red"
                type="button"
        >
          Clear all filters
        </button>
      </div>

      <ul class="grid xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-10 lg:gap-y-20">
        <li v-for="product in products"
            :key="product.id"
        >
          <ProductCard :product="product" :fix-mobile-height="300"/>
        </li>
      </ul>
    </div>
  </section>

</template>