<script setup lang="ts">
const isExpanded = ref(false)
const maxLength = 224

const description = `New signature release for NBA player Zion Williamson, as he gets his first collaboration on a sneaker. The Air Jordan 1 Retro Low OG Zion Williamson Voodoo features a highly intricate design with a voodoo doll-inspired theme. New signature release for NBA player Zion Williamson, as he gets his first collaboration on a sneaker. The Air Jordan 1 Retro Low OG Zion Williamson Voodoo features a highly intricate design with a voodoo doll-inspired theme.`

const isLong = computed(() => description.trim().length > maxLength)

const displayedText = computed(() => {
  const text = description.trim()

  if (isExpanded.value || !isLong.value) return text

  return text.slice(0, maxLength).trimEnd() + "..."
})
</script>

<template>

  <div class="flex flex-col gap-4">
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