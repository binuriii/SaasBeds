<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  channelManagerFaq
} from './ChannelManager.js'
import ChannelValueIntro from './ChannelValueIntro/ChannelValueIntro.vue'
import ChannelHowItWorks from './ChannelHowItWorks/ChannelHowItWorks.vue'
import ChannelFeatureRows from './ChannelFeatureRows/ChannelFeatureRows.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <ChannelValueIntro/>

    <ChannelHowItWorks/>

    <ChannelFeatureRows/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="channelManagerFaq" />

  </div>

</template>