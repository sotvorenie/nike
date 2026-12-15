<script setup lang="ts">
import type {ProductVariant} from "~/types/product.ts";

const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

const activeVariant = inject<Ref<ProductVariant | null>>('activeVariant')
</script>

<template>

  <div class="py-6 lg:py-10 border-y border-gray-800 mb-6 lg:mb-10">
    <ul class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 auto-rows-[1fr] gap-4">
      <li v-for="item in product?.variants"
          :key="item.id"
      >
        <button
            :class="[
                'h6 flex-center !font-semibold aspect-square border w-full',
                item.isAvailable ? 'border-dark hover:bg-gray-200' : 'bg-gray-300 border-gray-800 text-gray-1000 pointer-events-none',
                activeVariant?.id === item.id && 'pointer-events-none border-red text-red bg-gray-200'
            ]"
            type="button"
            @click="activeVariant = item"
        >
          {{item.size}}
        </button>
      </li>
    </ul>
  </div>

</template>