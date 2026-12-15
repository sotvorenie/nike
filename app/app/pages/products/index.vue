<script setup lang="ts">
import type {ActiveFilters} from "~/types/filter.ts";

import {ProductService} from "~/api/product/ProductService.ts";

import NewArrivalsFilters from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalsFilters.vue";
import NewArrivalsProducts from "~/components/blocks/new_arrivals/NewArrivalsProducts.vue";

import PageTopSectionWithBreadcrumbs from "~/components/common/PageTopSectionWithBreadcrumbs.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();

const pageTitle = 'New arrivals'
useHead({ title: pageTitle })

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: pageTitle,
  },
])

const page = ref<number>(1)

const filters = ref<Filters>()
provide('filters', filters)

const activeFilters = ref<ActiveFilters>({})
provide('activeFilters', activeFilters)

const { data: products, refresh: refreshProducts } = await useAsyncData(
    'products',
    () => {
      const { size, price, ...rest } = activeFilters.value ?? {}

      return ProductService.getProducts({
        page: page.value,
        filters: {
          includeFilters: true,
          ...rest,
          ...(size && { size: +size }),
          ...(price && { price: `${price[0]}-${price[1]}` }),
        },
      })
    },
    { watch: [page] },
)
filters.value = products.value?.data?.filters

watch(
    () => userStore.isLogged,
    () => refreshProducts(),
)

watch(
    activeFilters,
    () => refreshProducts(),
    {deep: true},
)
</script>

<template>

  <div class="has-pb flex flex-col gap-10 md:gap-20">
    <div>
      <PageTopSectionWithBreadcrumbs :breadcrumbs-links="breadcrumbsLinks"
                                     title="New arrivals"
                                     :title-counter="products?.meta.total ?? 0"
      />

      <NewArrivalsFilters/>
    </div>

    <NewArrivalsProducts :products="products?.data?.products ?? []"
                         :total="products?.meta.total ?? 0"
    />
  </div>

</template>