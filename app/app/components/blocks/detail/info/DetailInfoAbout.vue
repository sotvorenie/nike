<script setup lang="ts">
const route = useRoute()

const {data: product} = useNuxtData<Product>(`product-${route.params.slug}`)

const isExpanded = ref(false)
const maxLength = 224

const about = computed(() => {
  return product.value?.about?.trim() ?? ''
})

const isLong = computed(() => about.value.length > maxLength)

const displayedText = computed(() => {
  if (isExpanded.value || !isLong.value) return about.value

  return about.value.slice(0, maxLength).trimEnd() + "..."
})
</script>

<template>

  <div v-if="about" class="flex flex-col gap-4">
    <p class="h6">
      {{ displayedText }}
    </p>

    <button
        v-if="isLong"
        class="h6 !font-semibold underline hover:text-red text-left w-fit"
        type="button"
        @click="isExpanded = !isExpanded"
    >
      {{ isExpanded ? "See less" : "See more..." }}
    </button>
  </div>

</template>