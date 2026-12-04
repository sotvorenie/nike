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
import SelectUi from "~/components/ui/SelectUi.vue";
</script>

<template>

  <div class="flex gap-6">
    <SelectUi :options="genderOptionsData"
              placeholder="Gender"
              is-absolute
    />

    <SelectUi :options="categoryOptionsData"
              placeholder="Category"
              is-absolute
    />

    <SelectUi :options="productTypeOptionsData"
              placeholder="Product type"
              is-absolute
    />

    <SelectUi :options="sizeOptionsData"
              placeholder="Size"
              is-absolute
    />

    <SelectUi :options="priseOptionsData"
              placeholder="Prise"
              is-absolute
    />

    <SelectUi :options="colorOptionsData"
              placeholder="Color"
              is-absolute
    />

    <Modal>
      <template #activator="{open}">
        <NewArrivalFiltersButton @click="open">
          More filters +
        </NewArrivalFiltersButton>
      </template>

      <template #default>
        привет
      </template>
    </Modal>
  </div>

</template>