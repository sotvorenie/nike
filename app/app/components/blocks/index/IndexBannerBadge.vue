<script setup lang="ts">
import CurvedText from "~/components/ui/CurvedText.vue";
import LogoIcon from "~/components/icons/LogoIcon.vue";

defineProps<{
  badge: {
    text: string
    bgColor: string
  }
}>()
</script>

<template>

  <div :class="[
      'recolor-svg text-light z-10 bg-green-300 rounded-full w-44.5 aspect-square',
      `bg-${badge.bgColor}`,
  ]">
    <CurvedText
        class="font-accent uppercase"
        :text="badge.text"
        :size="178"
        :radius="115"
        :letter-spacing="3"
        position="top"
        :font-size="22"
        color="white"
    />

    <LogoIcon class="absolute bottom-[40%] right-[24%] w-20"/>

    <CurvedText
        class="font-accent uppercase"
        text="Nike"
        :size="178"
        :radius="155"
        :letter-spacing="15"
        position="bottom"
        :font-size="27"
        color="white"
    />
  </div>

</template>