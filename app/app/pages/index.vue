<script setup lang="ts">
import IndexAbout from "~/components/blocks/index/IndexAbout.vue";
import IndexBannersSlider from "~/components/blocks/index/banner/IndexBannersSlider.vue";
import IndexShopByCollection from "~/components/blocks/index/IndexShopByCollection.vue";
import IndexNewCollection from "~/components/blocks/index/IndexNewCollection.vue";
import IndexShopBySport from "~/components/blocks/index/IndexShopBySport.vue";
import IndexNewArrivals from "~/components/blocks/index/IndexNewArrivals.vue";

definePageMeta({
  headerMembersTheme: 'light',
})

useHead({
  title: 'Nike'
})
</script>

<template>

  <div class="has-gap">
    <IndexBannersSlider/>

    <IndexNewArrivals/>

    <IndexShopByCollection/>

    <IndexNewCollection/>

    <IndexShopBySport/>

    <IndexAbout/>
  </div>

</template>