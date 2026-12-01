<script setup lang="ts">
import type {MenuLink} from "~/types/menuLink.ts";

defineProps<{
  title: string
  links: MenuLink[]
}>()
</script>

<template>

  <div class="flex flex-col gap-4">
    <span class="text-light font-accent text-2xl uppercase">{{title}}</span>

    <ul class="flex flex-col gap-4">
      <li v-for="link in links"
          :key="link.id"
          class="text-base font-medium"
      >
        <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
      </li>
    </ul>
  </div>

</template>