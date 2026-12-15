<script setup lang="ts">
import NewArrivalFiltersButton
  from "~/components/blocks/new_arrivals/newArrivalFilters/NewArrivalFiltersButton.vue";

import Modal from "~/components/ui/Modal.vue";
import SelectUi from "~/components/ui/SelectUi.vue";
import RangeSlider from "~/components/ui/RangeSlider.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";

const filters = inject<Ref<Filters>>('filters')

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
    <SelectUi :options="genderOptions"
              placeholder="Gender"
              is-absolute
    />

    <SelectUi :options="categoryOptions"
              placeholder="Category"
              is-absolute
    />

    <SelectUi :options="productTypeOptions"
              placeholder="Product type"
              is-absolute
    />

    <SelectUi :options="sizeOptions"
              placeholder="Size"
              is-absolute
    />

    <SelectUi :options="colorOptions"
              placeholder="Color"
              is-absolute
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
                    @click="close"
          >
            Confirm
          </ButtonUi>
        </div>
      </template>
    </Modal>
  </div>

</template>