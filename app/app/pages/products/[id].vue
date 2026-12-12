<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import DetailSimilar from "~/components/blocks/detail/DetailSimilar.vue";
import DetailInfo from "~/components/blocks/detail/info/DetailInfo.vue";

import PageTopSectionWithBreadcrumbs from "~/components/common/PageTopSectionWithBreadcrumbs.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();

const route = useRoute()

const id = computed(() => {
  const raw = route.params.id
  const n = Number(Array.isArray(raw) ? raw[0] : raw)
  if (!Number.isInteger(n) || n <= 0) {
    throw createError({ status: 404, statusText: 'Product not found' })
  }
  return n
})

const {
  data: product,
  refresh: refreshProduct,
} = await useAsyncData(
    () => `product-${id.value}`,
    () => ProductService.getProduct({id: id.value}),
)

if (!product.value) {
  throw createError({ status: 404, statusText: 'Product not found' })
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

watch(
    () => userStore.isLogged,
    () => refreshProduct(),
)
</script>

<template>

  <div class="has-gap has-pb">
    <PageTopSectionWithBreadcrumbs :breadcrumbs-links="breadcrumbsLinks"
                                   size="small"
                                   has-bottom-border
    />

    <DetailInfo class="-mt-15 lg:mt-0"/>

    <DetailSimilar/>
  </div>

</template>