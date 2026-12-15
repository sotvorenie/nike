<script setup lang="ts">
import type {ProductVariant} from "~/types/product.ts";
import type {CartHasItem} from "~/types/cart.ts";

import {isCanceledErr} from "~/api";
import {CartService} from "~/api/cart/CartService.ts";

import DetailInfoGallery from "~/components/blocks/detail/info/DetailInfoGallery.vue";
import DetailInfoSlider from "~/components/blocks/detail/info/DetailInfoSlider.vue";
import DetailInfoData from "~/components/blocks/detail/info/DetailInfoData.vue";
import DetailInfoSizes from "~/components/blocks/detail/info/DetailInfoSizes.vue";
import DetailInfoActions from "~/components/blocks/detail/info/actions/DetailInfoActions.vue";
import DetailInfoAbout from "~/components/blocks/detail/info/DetailInfoAbout.vue";

import Skeleton from "~/components/ui/Skeleton.vue";

const route = useRoute()

const {nextSignal, isCurrent, abort} = useAbortableRequest()

const {isTablet} = useResponsive()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

const isAvailable = computed(() => {
  return product.value?.variants.some(variant => variant.isAvailable)
})

const activeVariant = ref<ProductVariant | null>(null)
provide('activeVariant', activeVariant)

const quantity = ref<string>('1')
provide('quantity', quantity)

const cartItem = ref<CartHasItem | null>(null)
provide('cartItem', cartItem)

const checkItemInCart = async () => {
  if (!activeVariant.value?.id) return

  const signal = nextSignal()

  try {
    const response = await CartService.checkItem({
      variantId: activeVariant.value.id,
      signal,
    })

    if (isCurrent(signal)) {
      cartItem.value = response
    }
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  }
}

watch(
    activeVariant,
    () => {
      abort()
      quantity.value = '1'
      checkItemInCart()
    },
)
</script>

<template>

  <section>
    <div class="container lg:grid grid-cols-[784fr_516fr] gap-5">
      <DetailInfoData v-if="isTablet"
                      class="mb-10"
      />

      <ClientOnly>
        <DetailInfoGallery v-if="!isTablet"/>

        <DetailInfoSlider v-else/>

        <template #fallback>
          <div class="grid grid-cols-2 gap-4">
            <Skeleton
                v-for="i in 5"
                :key="i"
                :class="i === 5 ? 'col-span-2' : 'aspect-square'"
            />
          </div>
        </template>
      </ClientOnly>

      <div class="mt-10 lg:mt-0">
        <div class="flex flex-col gap-10 pb-6 lg:pb-10">
          <DetailInfoData v-if="!isTablet"/>

          <DetailInfoAbout/>
        </div>

        <template v-if="isAvailable">
          <DetailInfoSizes v-if="product?.variants?.length"/>

          <DetailInfoActions/>
        </template>

        <p v-else class="h6 text-red !font-medium select-none">Not available..</p>
      </div>
    </div>
  </section>

</template>