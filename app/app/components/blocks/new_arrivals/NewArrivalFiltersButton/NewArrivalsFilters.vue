<script setup lang="ts">
import {sortByData} from "~/data/newArrivals.ts";

import SelectUi from "~/components/ui/SelectUi.vue";

import NewArrivalFiltersDesktop
  from "~/components/blocks/new_arrivals/NewArrivalFiltersButton/NewArrivalFiltersDesktop.vue";
import NewArrivalFiltersMobile
  from "~/components/blocks/new_arrivals/NewArrivalFiltersButton/NewArrivalFiltersMobile.vue";

const {isDesktop} = useResponsive()
</script>

<template>

  <section class="border-y border-gray-800">
    <div class="container py-7.5 flex justify-between md:justify-start xl:justify-between gap-2 md:gap-6">
      <NewArrivalFiltersDesktop v-if="isDesktop"/>

      <NewArrivalFiltersMobile v-else/>

      <SelectUi :options="sortByData"
                placeholder="Sort By"
                is-absolute
      />
    </div>
  </section>

</template>