<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import FavoritesItem from "~/components/blocks/favorites/FavoritesItem.vue";

import PageTopSectionWithBreadcrumbs from "~/components/common/PageTopSectionWithBreadcrumbs.vue";

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: pageTitle,
  },
])

const {data: products} = await useAsyncData(
    "favorites-products",
    () => ProductService.getProducts()
)

const pageTitle = 'Favorites'
useHead({ title: `(${products.value?.meta?.total ?? 0}) ${pageTitle}` })

const deleteItem = (id: number) => {
  if (!products.value) return

  const filteredProducts = products.value.data.filter(product => product.id !== id)

  products.value = {
    meta: {
      ...products.value.meta,
      total: products.value.meta.total - 1,
    },
    data: filteredProducts,
  }
}
</script>

<template>

  <div class="page-has-pt">
    <PageTopSectionWithBreadcrumbs :breadcrumbs-links="breadcrumbsLinks"
                                   title="Favorites"
                                   :title-counter="products?.meta?.total ?? 0"
    />

    <section>
      <div class="container">
        <ul>
          <li v-for="product in products?.data"
              :key="product.id"
              class="flex items-center justify-between gap-5 md:px-4 py-4 first:border-t border-b border-gray-700"
          >
            <FavoritesItem :product="product"
                           @delete="deleteItem"
            />
          </li>
        </ul>
      </div>
    </section>
  </div>

</template>