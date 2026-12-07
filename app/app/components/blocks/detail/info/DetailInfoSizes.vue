<script setup lang="ts">
import {detailSizesData} from "~/data/detail.ts";
</script>

<template>

  <div class="py-6 lg:py-10 border-y border-gray-800">
    <ul class="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 auto-rows-[1fr] gap-4">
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

</template>