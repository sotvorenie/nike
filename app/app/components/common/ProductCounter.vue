<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {CartService} from "~/api/cart/CartService.ts";

const props = defineProps<{
  maxCount: number | undefined
  variantId: number | undefined
  cartItemId: number | undefined
}>()

const emit = defineEmits<{
  delete: []
}>()

const quantity = defineModel('quantity', {type: Number})

const {nextSignal, isCurrent} = useAbortableRequest()

const isDelete = computed(() => {
  return quantity.value === 1
})

const isLoading = ref<boolean>(false)

const handleMinus = () => {
  if (!quantity.value) return

  if (isDelete.value) {
    return deleteItem()
  }

  quantity.value = Math.max( quantity.value - 1, 1)
}

const deleteItem = async () => {
  if (isLoading.value || !props.cartItemId) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    await CartService.deleteItem({
      cartItemId: props.cartItemId,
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
  if (!quantity.value) return

  quantity.value = Math.min( quantity.value + 1, (props.maxCount ?? 0))
}
</script>

<template>

  <div class="grid grid-cols-[1fr_2fr_1fr] bg-gray-100 border border-gray-300 w-fit">
    <slot name="minus"
          :handle-minus="handleMinus"
          :is-delete="isDelete"
    />

    <slot name="counter"/>

    <slot name="plus" :handle-plus="handlePlus"/>
  </div>

</template>