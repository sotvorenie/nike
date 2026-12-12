<script setup lang="ts">
import logo from '~/assets/images/Logo.svg';

import {headerActionLinks, headerMenuLinks} from "~/data/header.ts";

import BurgerMenu from "~/components/layouts/BurgerMenu.vue";

const route = useRoute()
const appConfig = useAppConfig()

const membersTheme = computed(() => route.meta.headerMembersTheme ?? appConfig.headerMembersTheme)

const {isTablet} = useResponsive()

const visibleActionLinks = computed(() => {
  return isTablet.value ? headerActionLinks.filter(l => l.id !== 2) : headerActionLinks
})
</script>

<template>

  <header>
    <div class="border-b border-gray-800">
      <div class="container flex justify-between gap-3 lg:gap-0 lg:grid grid-cols-[140fr_910fr_330fr] py-6 lg:py-0">
        <div class="flex items-center lg:border-r border-gray-800 lg:py-9 lg:px-3">
          <NuxtLink to="/">
            <NuxtImg :src="logo"
                     alt="Nike"
                     width="80"
                     height="29"
                     class="w-15 md:w-20"
            />
          </NuxtLink>
        </div>

        <nav class="hidden lg:block border-r border-gray-800 py-9 px-3">
          <ul class="h5 flex-center gap-8">
            <li v-for="link in headerMenuLinks"
                :key="link.label"
                class="font-medium"
            >
              <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="grid grid-cols-3 gap-4 lg:gap-0">
          <div v-for="link in visibleActionLinks"
               :key="link.id"
               class="recolor-svg flex-center lg:border-r border-gray-800 lg:py-6 lg:px-3"
          >
            <button v-if="link.isAuthRequired"
                    type="button"
                    @click="requireAuth(() => navigateTo(link.href))"
            >
              <Component :is="link.icon" />
            </button>

            <NuxtLink v-else
                      :to="link.href"
                      :title="link.title"
                      :aria-label="link.title"
            >
              <Component :is="link.icon" />
            </NuxtLink>
          </div>

          <BurgerMenu v-if="isTablet"/>
        </div>
      </div>
    </div>

    <div :class="membersTheme === 'dark' && 'bg-dark text-light'">
      <div class="container flex flex-col gap-2 text-center p-3">
        <p class="text-lg leading-none">Members : Free Shipping on Orders $50+</p>
        <a href="#" class="h6 !font-semibold underline leading-none">Join now</a>
      </div>
    </div>
  </header>

</template>