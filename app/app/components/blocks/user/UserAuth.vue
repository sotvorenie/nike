<script setup lang="ts">
import {getErrMessage, isCanceledErr} from "~/api";
import {AuthService} from "~/api/auth/AuthService.ts";

import InputUi from "~/components/ui/InputUi.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore();
import useMessageStore from "~/stores/useMessageStore.ts";
const messageStore = useMessageStore();

const {nextSignal, isCurrent, abort} = useAbortableRequest()

const isAuth = ref<boolean>(true)

const headButtons = [
  {
    label: 'LogIn',
    isActive: true,
    func: () => {
      clear()
      isAuth.value = true
    },
  },
  {
    label: 'Register',
    isActive: false,
    func: () => {
      clear()
      isAuth.value = false
    },
  },
]

const form = reactive({
  login: '',
  password: '',
  name: '',
})

const isLoading = ref<boolean>(false)

const submitBtnIsActive = computed(() => {
  if (isAuth.value) {
    return !!form.login.trim().length && !!form.password.trim().length
  }
  return !!form.login.trim().length && !!form.login.trim().length && !!form.name.trim().length
})

const clear = () => {
  abort()
  form.login = ''
  form.password = ''
  form.name = ''
}

const onSubmit = async () => {
  isLoading.value = true
  const signal = nextSignal()

  try {
    userStore.user = isAuth.value
        ? await AuthService.logIn({login: form.login, password: form.password, signal})
        : await AuthService.register({login: form.login, password: form.password, name: form.name, signal})

    messageStore.show(isAuth.value ? 'Successful logIn' : 'Successful registration')

    userStore.isLogged = true
    clear()
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
    messageStore.show(getErrMessage(err))
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}
</script>

<template>

  <div>
    <div class="flex justify-center gap-3 mb-4">
      <button v-for="button in headButtons"
              :key="button.label"
              :class="[
                  'h6 !font-semibold hover:text-red select-none',
                  button.isActive === isAuth && 'pointer-events-none text-red',
              ]"
              @click="button.func"
              type="button"
      >
        {{button.label}}
      </button>
    </div>

    <form class="flex flex-col gap-5"
          novalidate
          @submit.prevent="onSubmit"
    >
      <InputUi v-model="form.login"
               title="Login"
               maxlength="20"
      />

      <InputUi v-model="form.password"
               title="Password"
               maxlength="20"
      />

      <InputUi v-if="!isAuth"
               v-model="form.name"
               title="Name"
               maxlength="20"
      />

      <ButtonUi size="small"
                variant="dark"
                has-border
                :is-disabled="!submitBtnIsActive || isLoading"
                :is-loading="isLoading"
                type="submit"
      >
        {{isAuth ? "LogIn" : "Register"}}
      </ButtonUi>
    </form>
  </div>

</template>