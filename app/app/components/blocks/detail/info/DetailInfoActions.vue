<script setup lang="ts">
import {detailCountsOptionsData} from "~/data/detail.ts";

import SelectUi from "~/components/ui/SelectUi.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";

import LikeIcon from "~/components/icons/LikeIcon.vue";
</script>

<template>

  <div class="pt-6 lg:pt-10 grid gap-6 lg:gap-4">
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

</template>