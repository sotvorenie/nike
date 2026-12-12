<script setup lang="ts">
import {FavoritesService} from "~/api/favorites/FavoritesService.ts";

import FavoritesItem from "~/components/blocks/favorites/FavoritesItem.vue";

import PageTopSectionWithBreadcrumbs from "~/components/common/PageTopSectionWithBreadcrumbs.vue";

const listRef = ref<HTMLUListElement | null>(null)
useAutoAnimate(listRef)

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
    () => FavoritesService.getItems()
)

const pageTitle = 'Favorites'
useHead({ title: `(${products.value?.meta?.total ?? 0}) ${pageTitle}` })

const hasItems = computed(() => {
  return (products.value?.data?.length ?? 0) > 0
})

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

    <section v-if="hasItems">
      <div class="container">
        <ul ref="listRef">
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

    <section v-else>
      <div class="container flex flex-col gap-10">
        <h3 class="font-accent text-center">Favorites is empty..</h3>
      </div>
    </section>
  </div>

</template>