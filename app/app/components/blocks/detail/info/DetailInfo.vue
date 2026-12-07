<script setup lang="ts">
import {detailImagesData} from "~/data/detail.ts";

import DetailInfoGallery from "~/components/blocks/detail/info/DetailInfoGallery.vue";
import DetailInfoSlider from "~/components/blocks/detail/info/DetailInfoSlider.vue";
import DetailInfoData from "~/components/blocks/detail/info/DetailInfoData.vue";
import DetailInfoSizes from "~/components/blocks/detail/info/DetailInfoSizes.vue";
import DetailInfoActions from "~/components/blocks/detail/info/DetailInfoActions.vue";
import DetailInfoAbout from "~/components/blocks/detail/info/DetailInfoAbout.vue";

import Skeleton from "~/components/ui/Skeleton.vue";

const {isTablet} = useResponsive()
</script>

<template>

  <section>
    <div class="container lg:grid grid-cols-[784fr_516fr] gap-5">
      <DetailInfoData v-if="isTablet"
                      class="mb-10"
      />

      <ClientOnly>
        <DetailInfoGallery
            v-if="!isTablet"
            :images="detailImagesData"
        />

        <DetailInfoSlider
            v-else
            :images="detailImagesData"
        />

        <template #fallback>
          <div class="grid grid-cols-2 gap-4">
            <Skeleton
                v-for="i in 5"
                :key="i"
                :class="i === 5 ? 'col-span-2' : 'aspect-square'"
            />
          </div>
        </template>
      </ClientOnly>

      <div class="mt-10 lg:mt-0">
        <div class="flex flex-col gap-10 pb-6 lg:pb-10">
          <DetailInfoData v-if="!isTablet"/>

          <DetailInfoAbout/>
        </div>

        <DetailInfoSizes/>

        <DetailInfoActions/>
      </div>
    </div>
  </section>

</template>