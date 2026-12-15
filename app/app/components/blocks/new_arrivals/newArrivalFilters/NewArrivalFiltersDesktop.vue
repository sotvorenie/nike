<script setup lang="ts">
import type {Gender} from "#server/generated/prisma/enums.ts";
import type {ActiveFilters} from "~/types/filter.ts";

import NewArrivalFiltersButton
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersButton.vue";

import Modal from "~/components/ui/Modal.vue";
import SelectUi from "~/components/ui/SelectUi.vue";
import RangeSlider from "~/components/ui/RangeSlider.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";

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

watch(
    () => filters?.value?.price,
    (price) => {
      if (price) {
        range.value = [price.min ?? 0, price.max ?? 1000]
      }
    },
    {immediate: true},
)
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
                v-model="range"
                :min="filters?.price.min ?? 0"
                :max="filters?.price.max ?? 1000"
                :step="1"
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