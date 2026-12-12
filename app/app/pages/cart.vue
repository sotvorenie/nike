<script setup lang="ts">
import { TransitionPresets } from '@vueuse/core'

import type {CartProductVariant} from "~/types/cart.ts";

import {CartService} from "~/api/cart/CartService.ts";

import CartItem from "~/components/blocks/cart/CartItem.vue";

import ButtonUi from "~/components/ui/ButtonUi.vue";

const {data: cartItems} = await useAsyncData(
    "cart",
    () => CartService.getItems()
)

const cartProducts = useState<CartProductVariant[]>('cart-products', () => [])

if (cartItems.value?.data && cartProducts.value.length === 0) {
  cartProducts.value = cartItems.value.data.map(item => ({
    id: item.id,
    variantId: item.variant.id,
    size: item.variant.size,
    count: item.variant.count,
    isAvailable: item.variant.isAvailable,
    product: item.variant.product,
    isChecked: false,
    quantity: item.quantity,
  }))
}

const totalSum = computed(() => {
  return cartProducts.value.filter(p => p.isChecked).reduce((a, b) => a + b.product.price * b.quantity, 0)
})

const animatedTotal = useTransition(totalSum, {
  duration: 600,
  easing: TransitionPresets.easeOutCubic,
})

const listRef = ref<HTMLUListElement | null>(null)

const deleteItem = async (id: number) => {
  cartProducts.value = cartProducts.value.filter(p => p.id !== id)
}

onMounted(async () => {
  if (import.meta.client && listRef.value) {
    const {default: autoAnimate} = await import('@formkit/auto-animate')
    autoAnimate(listRef.value)
  }
})
</script>

<template>

  <div>
    <section class="pt-10 md:pt-25">
      <div class="container flex flex-col gap-10">
        <template v-if="(cartProducts?.length ?? 0) > 0">
          <h2 class="font-accent flex uppercase leading-none">Cart
            <span class="text-[0.65em] font-accent text-brown-200">({{cartProducts?.length ?? 0}})</span>
          </h2>

          <div class="border-y py-5 flex flex-wrap flex-col sm:flex-row md:items-center justify-between gap-y-4 gap-x-10">
            <div class="flex items-center gap-2 md:gap-5 font-accent">
              <h3>Total:</h3>

              <h3>{{Number(animatedTotal.toFixed(2)).toLocaleString()}}€</h3>
            </div>

            <ButtonUi variant="dark"
                      has-border
                      size="small"
                      class="px-6"
                      :is-disabled="totalSum === 0"
            >
              Checkout
            </ButtonUi>
          </div>

          <ul class="flex flex-col" ref="listRef">
            <li v-for="(product, index) in cartProducts"
                :key="product.id"
                class="flex md:grid md:grid-cols-[4fr_3fr_1fr] lg:grid-cols-[7fr_3fr_1fr] items-center gap-5 md:px-4 py-4 first:border-t border-b border-gray-700"
            >
              <CartItem
                  :variant="product"
                  @update:variant="(val) => {
                    if (val) cartProducts[index] = val
                  }"
                  @delete="deleteItem(product.id)"
              />
            </li>
          </ul>
        </template>

        <h3 v-else class="font-accent text-center py-30">
          Cart is empty..
        </h3>
      </div>
    </section>
  </div>

</template>