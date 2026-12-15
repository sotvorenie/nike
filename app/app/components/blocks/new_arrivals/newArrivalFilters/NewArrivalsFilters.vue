<script setup lang="ts">
import type {SortBy} from "#shared/types/sort.ts";

import {sortData} from "~/constants/sort.ts";

import SelectUi from "~/components/ui/SelectUi.vue";

import NewArrivalFiltersDesktop
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersDesktop.vue";
import NewArrivalFiltersMobile
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersMobile.vue";
import type {ActiveFilters} from "~/types/filter.ts";

const {isDesktop} = useResponsive()

const filters = inject<Ref<Filters>>('filters')
const activeFilters = inject<Ref<ActiveFilters>>('activeFilters')

const genderOptions = computed<Option[]>(() => {
  return filters?.value?.genders.map(gender => ({
    label: `${gender[0]}${gender.slice(1, gender.length).toLowerCase()}`,
    value: gender,
  })) ?? []
})

const categoryOptions = computed<Option[]>(() => {
  return filters?.value?.categories.map(category => ({
    label: category.name,
    value: category.slug,
  })) ?? []
})

const productTypeOptions = computed<Option[]>(() => {
  return filters?.value?.productTypes.map(productType => ({
    label: productType.name,
    value: productType.slug,
  })) ?? []
})

const sizeOptions = computed<Option[]>(() => {
  return filters?.value?.sizes.map(size => ({
    label: String(size),
    value: String(size),
  })) ?? []
})

const colorOptions = computed<Option[]>(() => {
  return filters?.value?.colors.map(color => ({
    label: color.name,
    value: color.slug,
  })) ?? []
})

const range = ref<[number, number]>([0, 1000])
</script>

<template>

  <section class="border-y border-gray-800">
    <div class="container py-7.5 flex justify-between md:justify-start xl:justify-between gap-2 md:gap-6">
      <NewArrivalFiltersDesktop v-if="isDesktop"
                                v-model:range="range"
                                :gender-options="genderOptions"
                                :category-options="categoryOptions"
                                :product-type-options="productTypeOptions"
                                :size-options="sizeOptions"
                                :color-options="colorOptions"
      />

      <NewArrivalFiltersMobile v-else
                               v-model:range="range"
                               :gender-options="genderOptions"
                               :category-options="categoryOptions"
                               :product-type-options="productTypeOptions"
                               :size-options="sizeOptions"
                               :color-options="colorOptions"
      />

      <SelectUi :model-value="activeFilters?.sortBy"
                :options="sortData"
                placeholder="Sort By"
                is-absolute
                @update:model-value="(val) => activeFilters && (activeFilters.sortBy = (val as SortBy))"
      />
    </div>
  </section>

</template>