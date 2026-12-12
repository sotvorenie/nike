<script setup lang="ts">
import Icon from "~/components/ui/Icon.vue";

import EmptyIcon from "~/components/icons/EmptyIcon.vue";

defineProps<{
  title: string
}>()
</script>

<template>

  <section>
    <div class="recolor-svg container flex flex-col">
      <Icon class="text-gray-1000 mb-10"
            :name="EmptyIcon"
            :size="120"
      />

      <h3 class="font-accent text-center mb-5">{{title}}..</h3>

      <NuxtLink to="/products"
                class="h4 !font-semibold text-center underline"
      >
        Go shopping
      </NuxtLink>
    </div>
  </section>

</template>