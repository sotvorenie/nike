<script setup lang="ts">
import type {ActiveFilters} from "~/types/filter.ts";

import NewArrivalFiltersButton
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersButton.vue";

import Modal from "~/components/ui/Modal.vue";
import Icon from "~/components/ui/Icon.vue";
import Accordion from "~/components/ui/Accordion.vue";
import RangeSlider from "~/components/ui/RangeSlider.vue";

import FiltersIcon from "~/components/icons/FiltersIcon.vue";

const props = defineProps<{
  genderOptions: Option[]
  categoryOptions: Option[]
  productTypeOptions: Option[]
  sizeOptions: Option[]
  colorOptions: Option[]
}>()

const range = defineModel<[number, number]>('range')

const filters = inject<Ref<Filters>>('filters')
const activeFilters = inject<Ref<ActiveFilters>>('activeFilters')

const allFilters: {label: string; key: keyof ActiveFilters; value: Option[]}[] = [
  {
    label: 'Genders',
    key: 'gender',
    value: props.genderOptions,
  },
  {
    label: 'Category',
    key: 'category',
    value: props.categoryOptions,
  },
  {
    label: 'Product type',
    key: 'productType',
    value: props.productTypeOptions,
  },
  {
    label: 'Size',
    key: 'size',
    value: props.sizeOptions,
  },
  {
    label: 'Color',
    key: 'color',
    value: props.colorOptions,
  },
]
</script>

<template>

  <Modal>
    <template #activator="{open}">
      <NewArrivalFiltersButton @click="open">
        <span>Filter ({{Object.values(activeFilters ?? []).length}})</span>

        <Icon :name="FiltersIcon" :size="24"/>
      </NewArrivalFiltersButton>
    </template>

    <template #default>
      <div class="flex flex-col gap-6">
        <Accordion v-for="filter in allFilters"
                   :key="filter.label"
                   icon-theme="dark"
        >
          <template #header>
            <span class="h6 !font-semibold">{{filter.label}}</span>
          </template>

          <template #content>
            <ul class="flex flex-col gap-2 pt-3 pl-2">
              <li v-for="item in filter.value"
                  :key="item.value"
              >
                <button :class="[
                          'font-medium',
                          item.value === (activeFilters as Record<string, string>)[filter.key] && 'text-red pointer-events-none'
                        ]"
                        type="button"
                        @click="activeFilters && ((activeFilters as Record<string, string>)[filter.key] = item.value)"
                >
                  {{item.label}}
                </button>
              </li>
            </ul>
          </template>
        </Accordion>

        <div class="flex flex-col gap-2">
          <span class="h6 !font-semibold">Price:</span>
          <RangeSlider
              :model-value="[filters?.price.min ?? 0, filters?.price.max ?? 1000]"
              :min="filters?.price.min ?? 0"
              :max="filters?.price.max ?? 1000"
              :step="1"
              @update:model-value="val => range = val"
          />
        </div>
      </div>
    </template>
  </Modal>

</template>