<script setup lang="ts">
import NewArrivalsFilters from "~/components/blocks/new_arrivals/NewArrivalsFilters.vue";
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
</script>

<template>

  <div>
    <div>
      <section>
        <div class="container py-14 flex flex-col gap-10">
          <Breadcrumbs :links="breadcrumbsLinks"/>

          <h2 class="font-accent flex uppercase leading-none">{{pageTitle}}
            <span class="text-[5rem] font-accent text-brown-200 leading-none">(12)</span>
          </h2>
        </div>
      </section>

      <NewArrivalsFilters/>
    </div>

    <NewArrivalsProducts/>
  </div>

</template>