<script setup lang="ts">
import type {Breadcrumb} from "~/types/breadcrumb.ts";

import ArrowIcon from "~/components/icons/ArrowIcon.vue";

defineProps<{
  links: Breadcrumb[]
}>()
</script>

<template>

  <ul class="flex items-center gap-y-2 gap-x-10 flex-wrap">
    <li v-for="(link, index) in links"
        :key="index"
        class="recolor-svg relative text-brown-200"
    >
      <NuxtLink :to="link.href"
                :class="[
                    'text-lg font-medium leading-[1.2]',
                    index === links.length - 1 && 'pointer-events-none',
                ]"
      >
        {{link.label}}
      </NuxtLink>

      <ArrowIcon v-if="index < links.length - 1"
                 class="abs-y left-[calc(100%_+_17px)] w-[0.4375rem] rotate-180"
      />
    </li>
  </ul>

</template>