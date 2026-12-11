<script setup lang="ts">
import DetailInfoActionsCount from "~/components/blocks/detail/info/actions/DetailInfoActionsCount.vue";
import DetailInfoActionsCart from "~/components/blocks/detail/info/actions/DetailInfoActionsCart.vue";
import DetailInfoActionsFavorite from "~/components/blocks/detail/info/actions/DetailInfoActionsFavorite.vue";
</script>

<template>

  <div class="grid gap-6 lg:gap-4">
    <div class="flex gap-2.5">
      <DetailInfoActionsCount/>

      <DetailInfoActionsCart/>
    </div>

    <DetailInfoActionsFavorite/>
  </div>

</template>