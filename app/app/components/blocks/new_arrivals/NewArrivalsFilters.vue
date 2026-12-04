<script setup lang="ts">
import {
  categoryOptionsData, colorOptionsData,
  genderOptionsData,
  priseOptionsData,
  productTypeOptionsData,
  sizeOptionsData, sortByData
} from "~/data/newArrivals.ts";

import SelectUi from "~/components/ui/SelectUi.vue";
import Modal from "~/components/ui/Modal.vue";
</script>

<template>

  <section class="border-y border-gray-800">
    <div class="container py-7.5 flex justify-between gap-6">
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
            <button class="h6 !font-semibold border border-brown-300 transition-colors hover:bg-gray-100 px-3 py-4.5"
                    type="button"
                    @click="open"
            >
              More filters +
            </button>
          </template>

          <template #default>
            привет
          </template>
        </Modal>
      </div>

      <SelectUi :options="sortByData"
                placeholder="Sort By"
                is-absolute
      />
    </div>
  </section>

</template>