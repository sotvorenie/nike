<script setup lang="ts">
import type {CartHasItem} from "~/types/cart.ts";

import DetailInfoActionsCount from "~/components/blocks/detail/info/actions/DetailInfoActionsCount.vue";
import DetailInfoActionsCart from "~/components/blocks/detail/info/actions/DetailInfoActionsCart.vue";
import DetailInfoActionsFavorite from "~/components/blocks/detail/info/actions/DetailInfoActionsFavorite.vue";

import ProductCounter from "~/components/common/ProductCounter.vue";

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
                    :delete-icon-size="30"
                    btn-class="h4 square-15"
                    counter-class="h5"
                    @delete="cartItem = null"
    />

    <DetailInfoActionsFavorite/>
  </div>

</template>