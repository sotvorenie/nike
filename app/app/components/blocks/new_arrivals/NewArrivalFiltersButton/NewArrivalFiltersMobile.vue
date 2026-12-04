<script setup lang="ts">
import {
  categoryOptionsData, colorOptionsData,
  genderOptionsData,
  priseOptionsData,
  productTypeOptionsData,
  sizeOptionsData
} from "~/data/newArrivals.ts";

import NewArrivalFiltersButton
  from "~/components/blocks/new_arrivals/NewArrivalFiltersButton/NewArrivalFiltersButton.vue";

import Modal from "~/components/ui/Modal.vue";
import Icon from "~/components/ui/Icon.vue";
import Accordion from "~/components/ui/Accordion.vue";

import FiltersIcon from "~/components/icons/FiltersIcon.vue";

const allFilters = [
  {
    label: 'Genres',
    value: genderOptionsData,
  },
  {
    label: 'Category',
    value: categoryOptionsData,
  },
  {
    label: 'Product type',
    value: productTypeOptionsData,
  },
  {
    label: 'Size',
    value: sizeOptionsData,
  },
  {
    label: 'Prise',
    value: priseOptionsData,
  },
  {
    label: 'Color',
    value: colorOptionsData,
  },
  {
    label: 'More filters',
    value: null,
  },
]
</script>

<template>

  <Modal>
    <template #activator="{open}">
      <NewArrivalFiltersButton @click="open">
        <span>Filter (0)</span>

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
                <button class="font-medium"
                        type="button"
                >
                  {{item.label}}
                </button>
              </li>
            </ul>
          </template>
        </Accordion>
      </div>
    </template>
  </Modal>

</template>