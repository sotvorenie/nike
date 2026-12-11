<script setup lang="ts">
import {isCanceledErr} from "~/api";

import ButtonUi from "~/components/ui/ButtonUi.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();
import useAuthModalStore from "~/stores/useAuthModalStore.ts";
const authModalStore = useAuthModalStore();

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const activeSize = inject('activeSize')

const handleCart = () => {
  userStore.isLogged ? addToCart() : authModalStore.open()
}

const addToCart = async () => {
  if (isLoading.value) return

  isLoading.value = true
  const signal = nextSignal()

  try {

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
            :is-disabled="!activeSize"
            @click="handleCart"
  >
    Add to cart
  </ButtonUi>

</template>