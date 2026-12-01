<script setup lang="ts">
import {
  footerAboutNikeLinks, footerBottomMenuLinks,
  footerGetHelpLinks,
  footerJoinUsLinks,
  footerMainLinks,
  footerSocialLinks
} from "~/data/footer.ts";

import FooterColumn from "~/components/layouts/FooterColumn.vue";

import Icon from "~/components/ui/Icon.vue";

const year = new Date().getFullYear()
</script>

<template>

  <footer class="bg-dark text-brown-100 pt-23 pb-8.5">
    <div class="container flex flex-col gap-9">
      <div class="flex flex-col gap-24.5 border border-b-light/15 pb-4">
        <div class="grid grid-cols-[174fr_658fr_146fr] gap-29">
          <ul class="flex flex-col gap-4">
            <li v-for="link in footerMainLinks"
                :key="link.id"
                class="font-accent text-2xl uppercase"
            >
              <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
            </li>
          </ul>

          <FooterColumn title="Get help" :links="footerGetHelpLinks"/>

          <FooterColumn title="About nike" :links="footerAboutNikeLinks"/>

          <FooterColumn title="Join us" :links="footerJoinUsLinks"/>

          <div class="flex flex-col gap-4">
            <span class="text-light font-accent text-2xl uppercase">Social</span>

            <ul class="flex gap-6.5">
              <li v-for="link in footerSocialLinks"
                  :key="link.id"
              >
                <NuxtLink :to="link.href">
                  <Component :is="link.icon" />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <nav>
          <ul class="flex items-center justify-between gap-3">
            <li v-for="link in footerBottomMenuLinks"
                :key="link.id"
                class="text-base font-medium"
            >
              <NuxtLink :to="link.href" class="flex items-center gap-2.5">
                <Icon v-if="'icon' in link" :name="link.icon" :size="20"/>
                <span v-else>{{link.label}}</span>
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="text-sm">
        © <time :datetime="String(year)">{{year}}</time> Olrich Redesign  | All Rights Reserved
      </div>
    </div>
  </footer>

</template>