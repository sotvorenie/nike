<script setup lang="ts">
import DetailInfoActionsSizes from "~/components/blocks/detail/info/actions/DetailInfoActionsSizes.vue";
import DetailInfoActionsCart from "~/components/blocks/detail/info/actions/DetailInfoActionsCart.vue";
import DetailInfoActionsFavorite from "~/components/blocks/detail/info/actions/DetailInfoActionsFavorite.vue";
</script>

<template>

  <div class="grid gap-6 lg:gap-4">
    <div class="flex gap-2.5">
      <DetailInfoActionsSizes/>

      <DetailInfoActionsCart/>
    </div>

    <DetailInfoActionsFavorite/>
  </div>

</template>