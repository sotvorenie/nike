<script setup lang="ts">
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

const {
  data: products,
  refresh: refreshProducts,
} = await useAsyncData(
    "products",
    () => ProductService.getProducts({
      page: page.value,
      filters: {
        includeFilters: true,
      }
    })
)
filters.value = products.value?.data?.filters

watch(
    () => userStore.isLogged,
    () => refreshProducts(),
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