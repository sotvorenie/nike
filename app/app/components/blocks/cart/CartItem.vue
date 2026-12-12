<script setup lang="ts">
import ProductCounter from "~/components/common/ProductCounter.vue";

import Checkbox from "~/components/ui/Checkbox.vue";

const cartItem = defineModel<CartProductVariant>('cartItem')

const emit = defineEmits<{
  delete: []
}>()

const updateQuantity = (quantity: number | undefined) => {
  if (!cartItem.value || !quantity) return

  cartItem.value.quantity = quantity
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
      <ProductCounter :quantity="(variant?.quantity ?? 0)"
                      :max-count="variant?.count"
                      :variant-id="variant?.id"
                      :cart-item-id="cartItem?.id"
                      :delete-icon-size="15"
                      btn-class="square-8 md:square-10 text-3xl"
                      counter-class="md:h6"
                      @update:quantity="updateQuantity"
                      @delete="emit('delete')"
      />

      <div class="text-lg font-medium">{{variant?.product?.price}}€ <span class="text-sm text-gray-1000">/ 1pc.</span></div>
    </div>
  </div>

  <Checkbox v-if="variant"
            v-model:is-checked="variant.isChecked"
            :size="30"
            class="ml-auto"
  />

</template>