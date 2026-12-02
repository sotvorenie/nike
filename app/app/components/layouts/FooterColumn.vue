<script setup lang="ts">
import type {MenuLink} from "~/types/menuLink.ts";

import Accordion from "~/components/ui/Accordion.vue";

defineProps<{
  title: string
  links: MenuLink[]
}>()
</script>

<template>

  <Accordion class="md:flex flex-col md:gap-4" visible-only-in-mobile>
    <template #header>
      <span class="h5 text-light font-accent uppercase">{{title}}</span>
    </template>

    <template #content>
      <ul class="flex flex-col gap-4 pl-2 md:pl-0 pt-4 md:pt-0">
        <li v-for="link in links"
            :key="link.id"
            class="font-medium"
        >
          <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
        </li>
      </ul>
    </template>
  </Accordion>

</template>