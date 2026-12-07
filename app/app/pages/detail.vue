<script setup lang="ts">
import DetailSimilar from "~/components/blocks/detail/DetailSimilar.vue";
import DetailInfo from "~/components/blocks/detail/info/DetailInfo.vue";

import Breadcrumbs from "~/components/common/Breadcrumbs.vue";

const route = useRoute()

definePageMeta({
  pageName: 'Air Jordan 1 Retro Low Voodoo',
})
const pageTitle = computed(() => route.meta.pageName ?? '')
useHead({title: pageTitle.value})

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: 'New arrivals',
    href: '/new_arrivals',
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