<script setup lang="ts">
import {detailCountsOptionsData, detailImagesData, detailSizesData} from "~/data/detail.ts";

import DetailGallery from "~/components/blocks/detail/info/DetailGallery.vue";

import SelectUi from "~/components/ui/SelectUi.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";
import Skeleton from "~/components/ui/Skeleton.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";
</script>

<template>

  <section>
    <div class="container grid grid-cols-[784fr_516fr] gap-5">
      <ClientOnly>
        <DetailGallery :images="detailImagesData"/>

        <template #fallback>
          <div class="grid grid-cols-2 gap-4 auto-rows-[1fr]">
            <Skeleton v-for="(_, index) in Array.from({length: 5})"
                      :class="index === 4 ? 'col-span-2' : 'aspect-square'"
            />
          </div>
        </template>
      </ClientOnly>

      <div>
        <div class="flex flex-col gap-10 pb-10">
          <p class="h6 text-gray-900">Men’s shoes</p>

          <h3 class="font-accent leading-[1.5] text-[3.125rem] md:text-[3.75rem]">
            AIR JORDAN 1 RETRO LOW VOODOO
          </h3>

          <p class="h6 !font-semibold">104,99€</p>

          <div class="flex flex-col gap-4">
            <p class="h6">
              New signature release for NBA player Zion Williamson, as he gets his first collaboration on a sneaker.
              The Air Jordan 1 Retro Low OG Zion Williamson Voodoo features a highly intricate design with a voodoo doll-inspired theme The Air Jordan 1 Retro Low OG Zion Williamson Voodoo features a highly intricate design with a voodoo doll-inspired theme
            </p>

            <button class="h6 !font-semibold underline hover:text-red text-left w-fit"
                    type="button"
            >
              See more
            </button>
          </div>
        </div>

        <div class="py-10 border-y border-gray-800">
          <ul class="grid grid-cols-7 auto-rows-[1fr] gap-4">
            <li v-for="(size, index) in detailSizesData"
                :key="index"
            >
              <button :class="[
                        'h6 flex-center !font-semibold aspect-square border w-full',
                        size.isActive ? 'border-dark hover:bg-gray-200' : 'bg-gray-300 border-gray-800 text-gray-1000 pointer-events-none',
                      ]"
                      type="button"
              >
                {{size.value}}
              </button>
            </li>
          </ul>
        </div>

        <div class="pt-10 grid gap-4">
          <div class="flex gap-2.5">
            <SelectUi class="w-20"
                      placeholder="1"
                      :options="detailCountsOptionsData"
                      is-absolute
            />

            <ButtonUi class="grow px-3"
                      size="default"
                      variant="dark"
                      has-border
            >
              Add to cart
            </ButtonUi>
          </div>

          <ButtonUi class="border-2 border-dark"
                    size="default"
          >
            <template #default>
              <div class="flex-center gap-6">
                <LikeIcon class="text-red w-7.5 h-auto"/>

                <h4 class="font-accent">REMOVE TO THE WISHLIST</h4>
              </div>
            </template>
          </ButtonUi>
        </div>
      </div>
    </div>
  </section>

</template>