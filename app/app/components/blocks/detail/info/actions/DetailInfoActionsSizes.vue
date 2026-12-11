<script setup lang="ts">
import {detailCountsOptionsData} from "~/data/detail.ts";

import SelectUi from "~/components/ui/SelectUi.vue";
</script>

<template>

  <SelectUi class="w-20"
            placeholder="1"
            :options="detailCountsOptionsData"
            is-absolute
  />

</template>