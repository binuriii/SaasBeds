<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  reportsAnalyticsFaq
} from './ReportsAnalytics.js'
import ReportsShowcase from './ReportsShowcaseData/ReportsShowcase.vue'
import ReportLibraryCarousel from './ReportLibraryCarousel/ReportLibraryCarousel.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <ReportsShowcase/>

    <ReportLibraryCarousel/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="reportsAnalyticsFaq" />

  </div>

</template>