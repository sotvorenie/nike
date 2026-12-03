<script setup lang="ts">
import {products} from "~/data/products.ts";

import IndexAbout from "~/components/blocks/index/about/IndexAbout.vue";
import IndexBannersSlider from "~/components/blocks/index/banner/IndexBannersSlider.vue";

import ProductsSliderSection from "~/components/common/productsSliderSection/ProductsSliderSection.vue";
</script>

<template>

  <div>
    <IndexBannersSlider/>

    <ProductsSliderSection title="NEW ARRIVALS"
                           :link="{label: 'See all items', href: '#'}"
                           :products="products"
    />

    <IndexAbout/>
  </div>

</template>