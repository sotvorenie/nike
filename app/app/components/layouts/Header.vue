<script setup lang="ts">
import logo from '~/assets/images/Logo.svg';

import {headerActionLinks, headerMenuLinks} from "~/data/header.ts";
</script>

<template>

  <header>
    <div class="container">
      <div class="grid grid-cols-[200fr_910fr_330fr] border border-b-gray-800">
        <div class="flex-center border border-r-gray-800 py-9 px-3">
          <NuxtImg :src="logo"
                   alt="Nike"
                   width="80"
                   height="29"
                   class="w-15 md:w-20"
          />
        </div>

        <nav class="border border-r-gray-800 py-9 px-3">
          <ul class="flex-center gap-8 text-2xl">
            <li v-for="link in headerMenuLinks"
                :key="link.label"
                class="font-medium"
            >
              <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="grid grid-cols-3 py-6 mr-15">
          <div v-for="link in headerActionLinks"
               :key="link.id"
               class="flex-center border border-r-gray-800 px-3"
          >
            <NuxtLink :to="link.href">
              <Component :is="link.icon" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-2 text-center p-3">
        <p>Members : Free Shipping on Orders $50+</p>
        <a href="#" class="text-xl font-semibold underline">Join now</a>
      </div>
    </div>
  </header>

</template>