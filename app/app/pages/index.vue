<script setup lang="ts">
import {products} from "~/data/products.ts";

import IndexAbout from "~/components/blocks/index/IndexAbout.vue";
import IndexBannersSlider from "~/components/blocks/index/banner/IndexBannersSlider.vue";
import IndexShopByCollection from "~/components/blocks/index/IndexShopByCollection.vue";
import IndexNewCollection from "~/components/blocks/index/IndexNewCollection.vue";
import IndexShopBySport from "~/components/blocks/index/IndexShopBySport.vue";

import ProductsSliderSection from "~/components/common/ProductsSliderSection.vue";
</script>

<template>

  <div>
    <IndexBannersSlider/>

    <ProductsSliderSection title="NEW ARRIVALS"
                           :link="{label: 'See all items', href: '#'}"
                           :products="products"
    />

    <IndexShopByCollection/>

    <IndexNewCollection/>

    <IndexShopBySport/>

    <IndexAbout/>
  </div>

</template>