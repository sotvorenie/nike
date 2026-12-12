<script setup lang="ts">
import type {CartHasItem} from "~/types/cart.ts";

import DetailInfoActionsCount from "~/components/blocks/detail/info/actions/DetailInfoActionsCount.vue";
import DetailInfoActionsCart from "~/components/blocks/detail/info/actions/DetailInfoActionsCart.vue";
import DetailInfoActionsFavorite from "~/components/blocks/detail/info/actions/DetailInfoActionsFavorite.vue";

import ProductCounter from "~/components/common/ProductCounter.vue";

import Icon from "~/components/ui/Icon.vue";

import DeleteIcon from "~/components/icons/DeleteIcon.vue";

const activeVariant = inject<Ref<ProductVariant | null>>('activeVariant')
const cartItem = inject<Ref<CartHasItem | null>>('cartItem')
</script>

<template>

  <div class="grid gap-6 lg:gap-4">
    <div v-if="!cartItem" class="flex gap-2.5">
      <DetailInfoActionsCount/>

      <DetailInfoActionsCart/>
    </div>

    <ProductCounter v-else
                    v-model:quantity="cartItem.quantity"
                    :max-count="activeVariant?.count"
                    :variant-id="activeVariant?.id"
                    :cart-item-id="cartItem?.id"
                    @delete="cartItem = null"
    >
      <template #minus="{handleMinus, isDelete}">
        <button class="h4 font-accent square-15 bg-gray-300 hover:bg-gray-500 hover:text-red"
                type="button"
                @click="handleMinus"
        >
          <Icon v-if="isDelete" :name="DeleteIcon" :size="30"/>

          <span v-else>-</span>
        </button>
      </template>

      <template #counter>
        <div class="h5 flex-center !font-medium">{{cartItem?.quantity}}</div>
      </template>

      <template #plus="{handlePlus}">
        <button class="h4 font-accent square-15 bg-gray-300 hover:bg-gray-500 hover:text-red"
                type="button"
                @click="handlePlus"
        >
          +
        </button>
      </template>
    </ProductCounter>

    <DetailInfoActionsFavorite/>
  </div>

</template>