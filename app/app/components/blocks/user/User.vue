<script setup lang="ts">
import UserAuth from "~/components/blocks/user/UserAuth.vue";
import UserProfile from "~/components/blocks/user/UserProfile.vue";

import Modal from "~/components/ui/Modal.vue";
import Icon from "~/components/ui/Icon.vue";

import UserIcon from "~/components/icons/UserIcon.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore()
import useAuthModalStore from "~/stores/useAuthModalStore.ts";
const authModalStore = useAuthModalStore()
</script>

<template>

  <Modal v-model="authModalStore.isOpen"
         :size="userStore.isLogged ? 500 : 400"
  >
    <template #activator="{open}">
      <button class="recolor-svg fixed z-[100] bottom-5 right-5 hover:text-red bg-light rounded-full"
              @click="open"
              title="Profile"
              aria-label="Profile"
              type="button"
      >
        <Icon :name="UserIcon" :size="40"/>
      </button>
    </template>

    <template #default="{close}">
      <UserAuth v-if="!userStore.isLogged"/>

      <UserProfile v-else @close="close"/>
    </template>
  </Modal>

</template>