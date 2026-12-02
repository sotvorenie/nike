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
      'recolor-svg text-light bg-green-300 rounded-full w-38 md:w-44.5 aspect-square',
      `bg-${badge.bgColor}`,
  ]">
    <CurvedText
        class="font-accent uppercase"
        :text="badge.text"
        :size="178"
        :mobile-size="151"
        :radius="115"
        :mobile-radius="100"
        :letter-spacing="3"
        :mobile-letter-spacing="2"
        position="top"
        :font-size="22"
        :mobile-font-size="19"
        color="white"
    />

    <LogoIcon class="absolute bottom-[40%] right-[28%] md:right-[24%] w-15 md:w-20"/>

    <CurvedText
        class="font-accent uppercase"
        text="Nike"
        :size="178"
        :mobile-size="151"
        :radius="155"
        :mobile-radius="128"
        :letter-spacing="15"
        :mobile-letter-spacing="8"
        position="bottom"
        :font-size="27"
        :mobile-font-size="24"
        color="white"
    />
  </div>

</template>