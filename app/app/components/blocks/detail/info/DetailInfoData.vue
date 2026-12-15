<script setup lang="ts">
const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)
</script>

<template>

  <div class="flex flex-col gap-4 lg:gap-10">
    <p class="h6 text-gray-900">{{product?.category?.name}}</p>

    <h3 class="font-accent leading-[1.5] text-[3.125rem] md:text-[3.75rem]">
      {{product?.name}}
    </h3>

    <p class="h6 !font-semibold">{{product?.price}}€</p>
  </div>

</template>