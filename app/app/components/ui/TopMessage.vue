<script setup lang="ts">
import useMessageStore from "~/stores/useMessageStore.ts";
const messageStore = useMessageStore();
</script>

<template>

  <Teleport to="body">
    <Transition name="from-top">
      <div v-if="messageStore.isVisible"
           class="flex-center fixed top-5 z-[10001] left-0 right-0 pointer-events-none"
      >
        <div class="py-2.5 px-5 rounded-xl font-medium bg-light text-dark border border-dark shadow-sm shadow-dark">
          {{messageStore.messageText}}
        </div>
      </div>
    </Transition>
  </Teleport>

</template>