<script setup lang="ts">
import {ProductService} from "~/api/product/ProductService.ts";

import NewArrivalsFilters from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalsFilters.vue";
import NewArrivalsProducts from "~/components/blocks/new_arrivals/NewArrivalsProducts.vue";

import Breadcrumbs from "~/components/common/Breadcrumbs.vue";

const route = useRoute()

definePageMeta({
  pageName: 'New arrivals',
})
const pageTitle = computed(() => route.meta.pageName ?? '')
useHead({title: pageTitle.value})

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: pageTitle.value,
  },
])

const {data: products} = await useAsyncData(
    'new-arrivals',
    () => ProductService.getProducts()
)
</script>

<template>

  <div>
    <div class="flex flex-col gap-10 md:gap-20">
      <div>
        <section>
          <div class="container py-14 flex flex-col gap-10">
            <Breadcrumbs :links="breadcrumbsLinks"/>

            <h2 class="font-accent flex uppercase leading-none">{{pageTitle}}
              <span class="text-[0.65em] font-accent text-brown-200">({{products?.meta.total}})</span>
            </h2>
          </div>
        </section>

        <NewArrivalsFilters/>
      </div>

      <NewArrivalsProducts :products="products?.data"
                           :total="products?.meta.total"
      />
    </div>
  </div>

</template>