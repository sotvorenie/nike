<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {AuthService} from "~/api/auth/AuthService.ts";

import Icon from "~/components/ui/Icon.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";

import UserIcon from "~/components/icons/UserIcon.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();

const emit = defineEmits<{
  close: []
}>()

const {nextSignal, isCurrent} = useAbortableRequest()

const isLoading = ref<boolean>(false)

const buttons = [
  {
    label: 'LogOut',
    func: () => handleLogout(),
  },
  {
    label: 'LogOut for all',
    func: () => handleLogout(true),
  },
]

const handleLogout = async (forAll: boolean = false) => {
  isLoading.value = true
  const signal = nextSignal()

  try {
    forAll ? await AuthService.logOutForAll(signal) : await AuthService.logOut(signal)
    userStore.clear()
    emit('close')
  } catch (err) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}
</script>

<template>

  <div class="grid grid-cols-2 gap-4">
    <div class="aspect-square h-full relative rounded-xl bg-gray-300">
      <Icon class="abs-center" :name="UserIcon" :size="80"/>
    </div>

    <div class="flex flex-col justify-between gap-4">
      <p class="font-medium text-lg"><span class="font-semibold">Name: </span> {{userStore.user.name}}</p>

      <div class="flex flex-col gap-3">
        <ButtonUi v-for="btn in buttons"
                  :key="btn.label"
                  size="small"
                  variant="dark"
                  has-border
                  :is-loading="isLoading"
                  @click="btn.func"
        >
          {{btn.label}}
        </ButtonUi>
      </div>
    </div>
  </div>

</template>