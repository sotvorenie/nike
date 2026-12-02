<script setup lang="ts">
import Icon from "~/components/ui/Icon.vue";

import LoadingIcon from "~/components/icons/LoadingIcon.vue";

withDefaults(
    defineProps<{
      size?: number
    }>(), {
      size: 30
    }
)
</script>

<template>

  <Icon :name="LoadingIcon" :size="size ?? 30"/>

</template>