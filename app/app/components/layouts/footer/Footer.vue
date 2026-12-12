<script setup lang="ts">
import {
  footerAboutNikeLinks, footerBottomMenuLinks,
  footerGetHelpLinks,
  footerJoinUsLinks,
  footerMainLinks,
  footerSocialLinks
} from "~/data/footer.ts";

import FooterColumn from "~/components/layouts/footer/FooterColumn.vue";
import FooterBottomLinks from "~/components/layouts/footer/FooterBottomLinks.vue";

const {isMobile} = useResponsive()

const year = new Date().getFullYear()

const visibleFirstBottomMenuLinks = computed(() => {
  return isMobile.value ? footerBottomMenuLinks.slice(0, 1) : footerBottomMenuLinks
})

const visibleLastBottomMenuLinks = computed(() => {
  return isMobile.value ? footerBottomMenuLinks.filter(l => l.id !== 1) : []
})
</script>

<template>

  <footer class="bg-dark text-brown-100 pt-10 md:pt-15 lg:pt-23 pb-10 md:pb-8.5">
    <div class="container flex flex-col gap-4 md:gap-9">
      <div class="flex flex-col gap-10 md:gap-24.5 md:border-b border-light/15 md:pb-4">
        <div class="grid md:grid-cols-[174fr_658fr] lg:grid-cols-[174fr_658fr_146fr] gap-10 xl:gap-29">
          <ul class="flex flex-col gap-10 md:gap-4 pb-10 md:pb-0 border-b border-light/15 md:border-none">
            <li v-for="link in footerMainLinks"
                :key="link.id"
                class="h5 font-accent uppercase text-light"
            >
              <NuxtLink :to="link.href">{{link.label}}</NuxtLink>
            </li>
          </ul>

          <div class="grid md:grid-cols-3 gap-10 xl:gap-29">
            <FooterColumn title="Get help" :links="footerGetHelpLinks"/>

            <FooterColumn title="About nike" :links="footerAboutNikeLinks"/>

            <FooterColumn title="Join us" :links="footerJoinUsLinks"/>
          </div>

          <div class="flex flex-col gap-4">
            <span class="hidden md:inline h5 text-light font-accent uppercase">Social</span>

            <ul class="flex items-center gap-6.5">
              <li v-for="link in footerSocialLinks"
                  :key="link.id"
                  class="recolor-svg"
              >
                <NuxtLink :to="link.href">
                  <Component :is="link.icon" />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <FooterBottomLinks :links="visibleFirstBottomMenuLinks"/>
      </div>

      <div class="text-sm md:text-center text-light/75">
        © <time :datetime="String(year)">{{year}}</time> by Sotvorenie (Витос)  | All Rights Reserved
      </div>

      <FooterBottomLinks v-if="isMobile"
                         class="mt-6"
                         :links="visibleLastBottomMenuLinks"
      />
    </div>
  </footer>

</template>