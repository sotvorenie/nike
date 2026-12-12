<script setup lang="ts">
import Like from "~/components/common/Like.vue";

defineProps<{
  product: ProductPreview
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()
</script>

<template>

  <div class="flex items-center gap-5 lg:gap-10">
    <div class="w-15 md:w-20 aspect-square bg-gray-100 relative rounded-lg overflow-hidden">
      <NuxtImg :src="product?.images?.[0]?.url"
               format="webp"
               quality="80"
               placeholder
               :class="[
                  'img-contain',
                  product?.images?.[0]?.position === 'CENTER' ? 'abs-center' : 'abs-x bottom-0',
               ]"
      />
    </div>

    <NuxtLink :to="`/products/${product?.id}`"
              class="h6 lg:h5 line-clamp-2 !font-medium gap-1 hidden md:inline"
    >
      {{product?.name}}
    </NuxtLink>
  </div>

  <Like :product-id="product.id"
        is-liked
        @like="emit('delete', product.id)"
  />

</template>