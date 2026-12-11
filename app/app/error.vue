<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

const handleError = () => clearError({ redirect: '/' })
</script>

<template>

  <NuxtLayout>
    <section class="error-page">
      <div class="container flex-center flex-col py-30">
        <h1 class="font-accent">{{ error.status }}</h1>
        <p class="h4 !font-bold">{{ error.statusText || 'Something went wrong' }}</p>
        <button class="h6 mt-10 !font-semibold hover:text-red" @click="handleError">
          Return to home page
        </button>
      </div>
    </section>
  </NuxtLayout>

</template>