<script setup lang="ts">
import type {CartHasItem} from "~/types/cart.ts";

import {isCanceledErr} from "~/api";
import {CartService} from "~/api/cart/CartService.ts";

import DetailInfoActionsCount from "~/components/blocks/detail/info/actions/DetailInfoActionsCount.vue";
import DetailInfoActionsCart from "~/components/blocks/detail/info/actions/DetailInfoActionsCart.vue";
import DetailInfoActionsFavorite from "~/components/blocks/detail/info/actions/DetailInfoActionsFavorite.vue";

import Icon from "~/components/ui/Icon.vue";

import DeleteIcon from "~/components/icons/DeleteIcon.vue";

const {nextSignal, isCurrent} = useAbortableRequest()

const activeVariant = inject<Ref<ProductVariant | null>>('activeVariant')
const cartItem = inject<Ref<CartHasItem | null>>('cartItem')

const isDelete = computed(() => {
  return cartItem?.value?.quantity === 1
})

const isLoading = ref<boolean>(false)

const handleMinus = () => {
  if (!cartItem?.value?.quantity) return

  if (isDelete.value) {
    return deleteItem()
  }

  cartItem.value.quantity = Math.max( cartItem.value.quantity - 1, 1)
}

const deleteItem = async () => {
  if (isLoading.value || !activeVariant?.value?.id || !cartItem?.value?.id) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    await CartService.deleteItem({
      cartItemId: cartItem.value.id,
      signal,
    })

    cartItem.value = null
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const handlePlus = () => {
  if (!activeVariant?.value?.count || !cartItem?.value?.quantity) return

  cartItem.value.quantity = Math.min( cartItem.value.quantity + 1, activeVariant.value.count)
}
</script>

<template>

  <div class="grid gap-6 lg:gap-4">
    <div v-if="!cartItem" class="flex gap-2.5">
      <DetailInfoActionsCount/>

      <DetailInfoActionsCart/>
    </div>

    <div v-else class="grid grid-cols-[1fr_2fr_1fr] bg-gray-100 border border-gray-300 w-fit">
      <button class="h4 font-accent square-15 bg-gray-300 hover:bg-gray-500 hover:text-red"
              type="button"
              @click="handleMinus"
      >
        <Icon v-if="isDelete" :name="DeleteIcon" :size="30"/>

        <span v-else>-</span>
      </button>

      <div class="h5 flex-center !font-medium">{{cartItem?.quantity}}</div>

      <button class="h4 font-accent square-15 bg-gray-300 hover:bg-gray-500 hover:text-red"
              type="button"
              @click="handlePlus"
      >
        +
      </button>
    </div>

    <DetailInfoActionsFavorite/>
  </div>

</template>