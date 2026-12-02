<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  mobileAppFaq
} from './MobileAppForHoteliers.js'
import MobileAppShowcase from './MobileAppShowcase/MobileAppShowcase.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />
    <MobileAppShowcase/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="mobileAppFaq" />

  </div>

</template>