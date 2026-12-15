<script setup lang="ts">
import type {SortBy} from "#shared/types/sort.ts";

import {sortData} from "~/constants/sort.ts";

import SelectUi from "~/components/ui/SelectUi.vue";

import NewArrivalFiltersDesktop
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersDesktop.vue";
import NewArrivalFiltersMobile
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersMobile.vue";

const {isDesktop} = useResponsive()

const activeFilters = inject<Ref<ActiveFilters>>('activeFilters')
</script>

<template>

  <section class="border-y border-gray-800">
    <div class="container py-7.5 flex justify-between md:justify-start xl:justify-between gap-2 md:gap-6">
      <NewArrivalFiltersDesktop v-if="isDesktop"/>

      <NewArrivalFiltersMobile v-else/>

      <SelectUi :model-value="activeFilters?.sortBy"
                :options="sortData"
                placeholder="Sort By"
                is-absolute
                @update:model-value="(val) => activeFilters && (activeFilters.sortBy = (val as SortBy))"
      />
    </div>
  </section>

</template>