<script setup lang="ts">

import IndexAboutColumn from "~/components/blocks/index/about/IndexAboutColumn.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";
</script>

<template>

  <section>
    <div class="bg-green-100/20">
      <div class="container py-10 md:py-17.5 grid md:grid-cols-2 gap-10 lg:gap-32">
        <IndexAboutColumn>
          <template #title>IT STARTED WITH A HANDSHAKE</template>
          <template #text>
            It started with a handshake. Two visionaries, Bill Bowerman and his University of Oregon runner Phil Knight, thought they could do a better job of designing and selling shoes to runners. They were right. Today Nike is the world’s leading innovator in athletic footwear, apparel, equipment and accessories. Along the way, Nike helped the world’s best athletes win races, games and championships.
          </template>
        </IndexAboutColumn>

        <IndexAboutColumn>
          <template #title>WE LEAD WITH INNOVATIVE PRODUCT</template>
          <template #text>
            True innovation isn’t just new and different. It’s new and better. It’s surprising. Sometimes it’s shocking. Nobody does that better than Nike. Yet we know you can’t anoint yourself as innovative the consumer ultimately decides that for themselves. That’s why we spend so much time with athletes and consumers listening, observing, studying and then creating products that enhance athletic performance and overall consumer experiences.
          </template>
        </IndexAboutColumn>
      </div>
    </div>

    <div class="bg-yellow">
      <div class="container py-10 md:py-11.5 flex-center flex-col md:flex-row gap-4 md:gap-8">
        <h4 class="font-accent text-center">JOIN OUR NIKE CLUB AND GET 15% OFF</h4>

        <ButtonUi size="small" class="px-7.5">
          SIGNUP FOR FREE!
        </ButtonUi>
      </div>
    </div>
  </section>

</template>