<script setup lang="ts">
import type {Gender} from "#server/generated/prisma/enums.ts";
import type {ActiveFilters} from "~/types/filter.ts";

import NewArrivalFiltersButton
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersButton.vue";

import Modal from "~/components/ui/Modal.vue";
import SelectUi from "~/components/ui/SelectUi.vue";
import RangeSlider from "~/components/ui/RangeSlider.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";

defineProps<{
  genderOptions: Option[]
  categoryOptions: Option[]
  productTypeOptions: Option[]
  sizeOptions: Option[]
  colorOptions: Option[]
}>()

const range = defineModel<[number, number]>('range')

const filters = inject<Ref<Filters>>('filters')
const activeFilters = inject<Ref<ActiveFilters>>('activeFilters')
</script>

<template>

  <div class="flex gap-6">
    <SelectUi :model-value="activeFilters?.gender"
              :options="genderOptions"
              placeholder="Gender"
              is-absolute
              @update:model-value="(val) => activeFilters && (activeFilters.gender = (val as Gender | null) ?? undefined)"
    />

    <SelectUi :model-value="activeFilters?.category"
              :options="categoryOptions"
              placeholder="Category"
              is-absolute
              @update:model-value="(val) => activeFilters && (activeFilters.category = val ?? undefined)"
    />

    <SelectUi :model-value="activeFilters?.productType"
              :options="productTypeOptions"
              placeholder="Product type"
              is-absolute
              @update:model-value="(val) => activeFilters && (activeFilters.productType = val ?? undefined)"
    />

    <SelectUi :model-value="activeFilters?.size"
              :options="sizeOptions"
              placeholder="Size"
              is-absolute
              @update:model-value="(val) => activeFilters && (activeFilters.size = val ?? undefined)"
    />

    <SelectUi :model-value="activeFilters?.color"
              :options="colorOptions"
              placeholder="Color"
              is-absolute
              @update:model-value="(val) => activeFilters && (activeFilters.color = val ?? undefined)"
    />

    <Modal>
      <template #activator="{open}">
        <NewArrivalFiltersButton @click="open">
          More filters +
        </NewArrivalFiltersButton>
      </template>

      <template #default="{close}">
        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2">
            <span class="font-semibold">Price:</span>
            <RangeSlider
                :model-value="[filters?.price.min ?? 0, filters?.price.max ?? 1000]"
                :min="filters?.price.min ?? 0"
                :max="filters?.price.max ?? 1000"
                :step="1"
                @update:model-value="val => range = val"
            />
          </div>

          <ButtonUi class="font-accent w-full"
                    size="small"
                    variant="dark"
                    has-border
                    @click="() => {
                      activeFilters && (activeFilters.price = range)
                      close()
                    }"
          >
            Confirm
          </ButtonUi>
        </div>
      </template>
    </Modal>
  </div>

</template>