<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  rateManagerFaq
} from './RateManager.js'
import RateManagerValueIntro from './RateManagerValueIntro/RateManagerValueIntro.vue'
import RateManagerFeatures from '../BookingEngine/RateManagerFeatures/RateManagerFeatures.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <RateManagerValueIntro/>

    <RateManagerFeatures/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="rateManagerFaq" />

  </div>

</template>