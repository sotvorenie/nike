<script setup lang="ts">
import logo from '~/assets/images/Logo.svg';

import {headerActionLinks, headerMenuLinks} from "~/data/header.ts";
</script>

<template>

  <header>
    <div class="border-b border-gray-800">
      <div class="container grid grid-cols-[140fr_910fr_330fr]">
        <div class="flex items-center border-r border-gray-800 py-9 px-3">
          <NuxtLink to="/">
            <NuxtImg :src="logo"
                     alt="Nike"
                     width="80"
                     height="29"
                     class="w-15 md:w-20"
            />
          </NuxtLink>
        </div>

        <nav class="border-r border-gray-800 py-9 px-3">
          <ul class="flex-center gap-8 text-2xl">
            <li v-for="link in headerMenuLinks"
                :key="link.label"
                class="font-medium"
            >
              <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="grid grid-cols-3">
          <div v-for="link in headerActionLinks"
               :key="link.id"
               class="recolor-svg flex-center border-r border-gray-800 py-6 px-3"
          >
            <NuxtLink :to="link.href"
                      :title="link.title"
                      :aria-label="link.title"
            >
              <Component :is="link.icon" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <div class="container flex flex-col gap-2 text-center p-3">
      <p class="text-lg leading-none">Members : Free Shipping on Orders $50+</p>
      <a href="#" class="text-xl font-semibold underline leading-none">Join now</a>
    </div>
  </header>

</template>