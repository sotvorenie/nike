<script setup lang="ts">
import Icon from "~/components/ui/Icon.vue";

import BurgerMenuIcon from "~/components/icons/BurgerMenuIcon.vue";
</script>

<template>

  <button type="button">
    <Icon :name="BurgerMenuIcon" :size="50" recolor/>
  </button>

</template>