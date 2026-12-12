<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {PaymentService} from "~/api/payment/PaymentService.ts";

import ButtonUi from "~/components/ui/ButtonUi.vue";

const props = defineProps<{
  totalSum: number
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const handlePay = async () => {
  if (isLoading.value) return

  isLoading.value = true
  const signal = nextSignal()

  try {
    const {url} = await PaymentService.createPayment({
      amount: props.totalSum,
      signal,
    })

    await navigateTo(url, {external: true})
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

  <ButtonUi variant="dark"
            has-border
            size="small"
            class="px-6"
            :is-disabled="totalSum === 0"
            :is-loading="isLoading"
            @click="handlePay"
  >
    Checkout
  </ButtonUi>

</template>