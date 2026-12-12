<script setup lang="ts">
import { TransitionPresets } from '@vueuse/core'

import type {CartProductVariant} from "~/types/cart.ts";

import {CartService} from "~/api/cart/CartService.ts";

import CartItem from "~/components/blocks/cart/CartItem.vue";

import PageTopSectionWithBreadcrumbs from "~/components/common/PageTopSectionWithBreadcrumbs.vue";

import ButtonUi from "~/components/ui/ButtonUi.vue";

const listRef = ref<HTMLUListElement | null>(null)
useAutoAnimate(listRef)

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

const pageTitle = 'Cart'
useHead({ title: () => `(${cartProducts.value?.length ?? 0}) ${pageTitle}` })

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: pageTitle,
  },
])

const totalSum = computed(() => {
  return cartProducts.value.filter(p => p.isChecked).reduce((a, b) => a + b.product.price * b.quantity, 0)
})

const animatedTotal = useTransition(totalSum, {
  duration: 600,
  easing: TransitionPresets.easeOutCubic,
})

const hasItems = computed(() => {
  return (cartProducts.value?.length ?? 0) > 0
})

const deleteItem = async (id: number) => {
  cartProducts.value = cartProducts.value.filter(p => p.id !== id)
}
</script>

<template>

  <div :class="['has-pb', hasItems && 'has-gap']">
    <div>
      <PageTopSectionWithBreadcrumbs :breadcrumbs-links="breadcrumbsLinks"
                                     title="Cart"
                                     :title-counter="cartProducts?.length ?? 0"
      />

      <section v-if="hasItems" class="border-y">
        <div class="container py-5 flex flex-wrap flex-col sm:flex-row md:items-center justify-between gap-y-4 gap-x-10">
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
      </section>
    </div>

    <section v-if="hasItems">
      <div class="container">
        <ul ref="listRef">
          <li v-for="(product, index) in cartProducts"
              :key="product.id"
              class="flex md:grid md:grid-cols-[4fr_3fr_1fr] lg:grid-cols-[7fr_3fr_1fr] items-center gap-5 md:px-4 py-4 first:border-t border-b border-gray-700"
          >
            <CartItem
                :cart-item="product"
                @update:cart-item="(val) => {
                    if (val) cartProducts[index] = val
                  }"
                @delete="deleteItem(product.id)"
            />
          </li>
        </ul>
      </div>
    </section>

    <section v-else>
      <div class="container flex flex-col gap-10">
        <h3 class="font-accent text-center">Cart is empty..</h3>
      </div>
    </section>
  </div>

</template>