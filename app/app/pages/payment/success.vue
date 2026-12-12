<script setup lang="ts">
import type {PaymentStatus} from "#shared/types/payment.ts";

import {isCanceledErr} from "~/api";
import {PaymentService} from "~/api/payment/PaymentService.ts";

import Loading from "~/components/ui/Loading.vue";

const route = useRoute()

const {nextSignal, isCurrent} = useAbortableRequest()

const status = ref<PaymentStatus>('pending')
const isLoading = ref<boolean>(true)
const errorMessage = ref<string>('')

const orderId = computed(() => {
  return Number(route.query.orderId)
})

const checkPayment = async () => {
  if (!orderId.value || isNaN(orderId.value)) {
    status.value = 'canceled'
    errorMessage.value = 'Incorrect link to the payment page'
    return
  }

  isLoading.value = true
  const signal = nextSignal()

  try {
    const response = await PaymentService.checkPayment({
      paymentId: orderId.value,
      signal,
    })

    success(response)
  } catch (err: unknown) {
    if (isCanceledErr(err)) return

    status.value = 'canceled'
    errorMessage.value = 'Error while verifying payment'
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const success = (response: PaymentStatus) => {
  if (response === 'succeeded') {
    status.value = 'succeeded'
  } else if (response === 'canceled') {
    status.value = 'canceled'
    errorMessage.value = 'The payment was canceled or did not go through'
  } else {
    status.value = 'canceled'
    errorMessage.value = 'The payment is still being processed. Please check the order status later.'
  }
}

onMounted(checkPayment)
</script>

<template>
  <div class="has-pb">
    <section class="pt-25">
      <div class="container flex-center">
        <div v-if="isLoading" class="flex flex-col items-center gap-5">
          <h3 class="!font-bold">Checking payment status...</h3>
          <Loading :size="50"/>
        </div>

        <div v-else class="flex-center flex-col gap-5">
          <h3 class="!font-bold uppercase">
            {{status === 'succeeded' ? 'Payment was successful!' : 'Payment error'}}
          </h3>

          <p class="h5 text-gray-1000">
            {{status === 'succeeded'
              ? 'Thank you for your order. We have already begun putting your package together.'
              : errorMessage
            }}
          </p>

          <NuxtLink to="/products"
                    class="h4 !font-semibold text-center underline"
          >
            Go shopping
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>