<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {CartService} from "~/api/cart/CartService.ts";

import Checkbox from "~/components/ui/Checkbox.vue";
import Icon from "~/components/ui/Icon.vue";

import DeleteIcon from "~/components/icons/DeleteIcon.vue";

const variant = defineModel<CartProductVariant>('variant')

const emit = defineEmits<{
  delete: []
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isDelete = computed(() => {
  if (!variant.value) return false

  return variant.value.quantity === 1
})

const isLoading = ref<boolean>(false)

const handleMinus = () => {
  if (!variant.value) return false

  if (isDelete.value) {
    return deleteItem()
  }

  variant.value = {
    ...variant.value,
    quantity: Math.max(variant.value.quantity - 1, 1),
  }
}

const deleteItem = async () => {
  if (isLoading.value || !variant.value?.id) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    await CartService.deleteItem({
      cartItemId: variant.value.id,
      signal,
    })

    emit('delete')
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const handlePlus = () => {
  if (!variant.value) return false
  variant.value = {
    ...variant.value,
    quantity: Math.min(variant.value.quantity + 1, variant.value.count),
  }
}
</script>

<template>

  <div class="flex items-center gap-5 lg:gap-10">
    <div class="w-15 md:w-20 aspect-square bg-gray-100 relative rounded-lg overflow-hidden">
      <NuxtImg :src="variant?.product?.images?.[0]?.url"
               format="webp"
               quality="80"
               placeholder
               :class="[
                           'img-contain',
                           variant?.product?.images?.[0]?.position === 'CENTER' ? 'abs-center' : 'abs-x bottom-0',
                       ]"
      />
    </div>

    <NuxtLink :to="`/products/${variant?.product?.id}`"
              class="flex-col gap-1 hidden md:flex"
    >
      <span class="h6 lg:h5 line-clamp-2 !font-medium">{{variant?.product?.name}}</span>
      <p class="text-gray-1000"><span class="font-bold">Size: </span>{{variant?.size}}</p>
    </NuxtLink>
  </div>

  <div class="flex flex-col gap-2">
    <NuxtLink :to="`/products/${variant?.product?.id}`"
              class="flex flex-col gap-1 md:hidden !font-medium"
    >
      <span class="line-clamp-2 !font-medium">{{variant?.product?.name}}</span>
      <p class="text-sm text-gray-1000"><span class="font-bold">Size: </span>{{variant?.size}}</p>
    </NuxtLink>

    <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
      <div class="grid grid-cols-[1fr_1.5fr_1fr] bg-gray-100 border border-gray-700 w-fit">
        <button class="square-8 md:square-10 text-3xl font-accent bg-gray-300 hover:bg-gray-200 hover:text-red select-none"
                :title="isDelete ? 'Delete' : 'Minus'"
                :aria-label="isDelete ? 'Delete' : 'Minus'"
                type="button"
                @click="handleMinus"
        >
          <Icon v-if="isDelete" :name="DeleteIcon" :size="15"/>
          <span v-else>-</span>
        </button>

        <div class="md:h6 flex-center !font-medium select-none">
          {{variant?.quantity}}
        </div>

        <button class="square-8 md:square-10 text-3xl font-accent bg-gray-300 hover:bg-gray-200 hover:text-red select-none"
                title="Plus"
                aria-label="Plus"
                :disabled="variant?.quantity === variant?.count"
                type="button"
                @click="handlePlus"
        >
          +
        </button>
      </div>

      <div class="text-lg font-medium">{{variant?.product?.price}}€ <span class="text-sm text-gray-1000">/ 1pc.</span></div>
    </div>
  </div>

  <Checkbox v-if="variant"
            v-model:is-checked="variant.isChecked"
            :size="30"
            class="ml-auto"
  />

</template>