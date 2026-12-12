<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {CartService} from "~/api/cart/CartService.ts";

import Icon from "~/components/ui/Icon.vue";

import DeleteIcon from "~/components/icons/DeleteIcon.vue";

const props = defineProps<{
  maxCount: number | undefined
  variantId: number | undefined
  cartItemId: number | undefined
  deleteIconSize?: number
  btnClass?: string
  counterClass?: string
}>()

const emit = defineEmits<{
  delete: []
}>()

const quantity = defineModel<number | undefined>('quantity')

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

const updateItem = async () => {
  if (!props.cartItemId || !quantity.value) return

  const signal = nextSignal()

  try {
    await CartService.updateItem({
      cartItemId: props.cartItemId,
      quantity: quantity.value,
      signal,
    })
  } catch (err) {
    if (isCanceledErr(err)) return
  }
}

const debouncedUpdate = useDebounceFn(updateItem, 500)

watch(quantity, debouncedUpdate)
</script>

<template>

  <div class="grid grid-cols-[1fr_2fr_1fr] bg-gray-100 border border-gray-300 w-fit">
    <button :class="['font-accent bg-gray-300 hover:bg-gray-200 hover:text-red select-none', btnClass]"
            :disabled="isLoading"
            type="button"
            @click="handleMinus"
    >
      <Icon v-if="isDelete" :name="DeleteIcon" :size="deleteIconSize ?? 15"/>

      <span v-else>-</span>
    </button>

    <div :class="['flex-center !font-medium select-none', counterClass]">
      {{quantity}}
    </div>

    <button :class="['font-accent bg-gray-300 hover:bg-gray-200 hover:text-red select-none', btnClass]"
            :disabled="quantity === maxCount || isLoading"
            type="button"
            @click="handlePlus"
    >
      +
    </button>
  </div>

</template>