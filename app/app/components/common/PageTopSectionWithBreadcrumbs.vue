<script setup lang="ts">
import Breadcrumbs from "~/components/common/Breadcrumbs.vue";

withDefaults(
    defineProps<{
      breadcrumbsLinks: Breadcrumb[]
      size?: 'default' | 'small'
      title?: string
      titleCounter?: number
      hasBottomBorder?: boolean
    }>(), {
      size: 'default',
    }
)
</script>

<template>

  <section :class="hasBottomBorder && 'border-b border-gray-800'">
    <div :class="[
             'container flex flex-col gap-10',
              size === 'default' ? 'py-14' : 'py-7.5',
         ]"
    >
      <Breadcrumbs :links="breadcrumbsLinks"/>

      <h2 v-if="title" class="font-accent flex uppercase leading-none">
        {{title}}
        <span v-if="titleCounter"
              class="text-[0.65em] font-accent text-brown-200"
        >
          ({{titleCounter}})
        </span>
      </h2>
    </div>
  </section>

</template>