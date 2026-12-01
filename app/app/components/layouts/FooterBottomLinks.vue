<script setup lang="ts">
import type {MenuLink, MenuLinkFull} from "~/types/menuLink.ts";

import Icon from "~/components/ui/Icon.vue";

defineProps<{
  links: Array<MenuLink | MenuLinkFull>
}>()
</script>

<template>

  <nav>
    <ul class="flex flex-col md:flex-row md:items-center lg:justify-between gap-10 md:gap-4 flex-wrap">
      <li v-for="link in links"
          :key="link.id"
          class="recolor-svg font-medium"
      >
        <NuxtLink :to="link.href" class="flex items-center gap-2.5">
          <Icon v-if="'icon' in link"
                class="text-light"
                :name="link.icon"
                :size="20"
          />
          <span>{{link.label}}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>

</template>