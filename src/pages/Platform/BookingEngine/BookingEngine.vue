<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  bookingEngineFaq
} from './BookingEngine.js'
import BookingEngineShowcase from './BookingEngineShowcase/BookingEngineShowcase.vue'
import RateManagerFeatures from './RateManagerFeatures/RateManagerFeatures.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <BookingEngineShowcase/>

    <RateManagerFeatures/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="bookingEngineFaq" />

  </div>

</template>