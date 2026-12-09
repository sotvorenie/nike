<script setup lang="ts">
import ProductCard from "~/components/common/ProductCard.vue";

defineProps<{
  products: ProductPreview[] | undefined
  total: number | undefined
}>()
</script>

<template>

  <section>
    <div class="container">
      <div class="flex items-center justify-between gap-10 text-brown-200 mb-10 lg:mb-20">
        <p class="h6 !font-bold">{{total ?? 0}} {{(total ?? 0) === 1 ? 'PRODUCT' : 'PRODUCTS'}}</p>

        <button class="underline font-bold hover:text-red"
                type="button"
        >
          Clear all filters
        </button>
      </div>

      <ul v-if="products?.length"
          class="grid xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-10 lg:gap-y-20"
      >
        <li v-for="product in products"
            :key="product.id"
        >
          <ProductCard :product="product" :fix-mobile-height="300"/>
        </li>
      </ul>
    </div>
  </section>

</template>