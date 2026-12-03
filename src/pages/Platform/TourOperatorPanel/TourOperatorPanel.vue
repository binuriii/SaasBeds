<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  tourOperatorFaq
} from './TourOperatorPanel.js'
import TourOperatorValueIntro from './TourOperatorValueIntro/TourOperatorValueIntro.vue'
import TourOperatorFeatureRows from './TourOperatorFeatureRows/TourOperatorFeatureRows.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <TourOperatorValueIntro/>

    <TourOperatorFeatureRows/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="tourOperatorFaq" />

  </div>

</template>