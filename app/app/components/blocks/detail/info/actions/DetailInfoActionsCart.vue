<script setup lang="ts">
import type {ProductVariant} from "~/types/product.ts";

import {isCanceledErr} from "~/api";
import {CartService} from "~/api/cart/CartService.ts";

import ButtonUi from "~/components/ui/ButtonUi.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();
import useAuthModalStore from "~/stores/useAuthModalStore.ts";
const authModalStore = useAuthModalStore();

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const activeVariant = inject<Ref<ProductVariant | null>>('activeVariant')
const quantity = inject<Ref<string | null>>('quantity')

const isAddedToCart = ref<boolean>(false)

const handleCart = () => {
  userStore.isLogged ? addToCart() : authModalStore.open()
}

const addToCart = async () => {
  if (isLoading.value || !activeVariant?.value?.id || !quantity?.value) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    await CartService.addItem({
      variantId: activeVariant.value.id,
      quantity: +quantity.value,
      signal,
    })

    isAddedToCart.value = true
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}
</script>

<template>

  <ButtonUi class="grow px-3"
            size="default"
            variant="dark"
            has-border
            :is-loading="isLoading"
            :is-disabled="!activeVariant"
            @click="handleCart"
  >
    {{ isAddedToCart ? 'Added to cart' : 'Add to cart' }}
  </ButtonUi>

</template>