<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import DetailSimilar from "~/components/blocks/detail/DetailSimilar.vue";
import DetailInfo from "~/components/blocks/detail/info/DetailInfo.vue";

import Breadcrumbs from "~/components/common/Breadcrumbs.vue";

const route = useRoute()

const id = computed(() => {
  const raw = route.params.id
  const n = Number(Array.isArray(raw) ? raw[0] : raw)
  if (!Number.isInteger(n) || n <= 0) {
    throw createError({ statusCode: 404, statusMessage: 'Invalid product id' })
  }
  return n
})

const {data: product} = await useAsyncData(
    () => `product-${id.value}`,
    () => ProductService.getProduct(id.value),
)

if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found' })
}

const pageTitle = computed(() => product.value?.name ?? '')
useHead({title: pageTitle.value})

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: 'New arrivals',
    href: '/products',
  },
  {
    label: pageTitle.value,
  },
])
</script>

<template>

  <div>
    <section class="border-b border-gray-800">
      <div class="container py-7.5">
        <Breadcrumbs :links="breadcrumbsLinks"/>
      </div>
    </section>

    <DetailInfo class="-mt-15 lg:mt-0"/>

    <DetailSimilar/>
  </div>

</template>