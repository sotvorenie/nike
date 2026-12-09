<script setup lang="ts">
import UserAuth from "~/components/blocks/user/UserAuth.vue";

import Modal from "~/components/ui/Modal.vue";
import Icon from "~/components/ui/Icon.vue";

import UserIcon from "~/components/icons/UserIcon.vue";

import useUserStore from "~/stores/useUserStore.ts";
const userStore = useUserStore()
</script>

<template>

  <Modal>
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

    <template #default>
      <UserAuth v-if="!userStore.isLogged"/>
    </template>
  </Modal>

</template>