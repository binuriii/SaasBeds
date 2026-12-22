<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import { hero, seo, guidesFaq, useGuidesSeo } from './Guides.js'
import GuidePage from './GuidePage/GuidePage.vue'
useGuidesSeo(() => seo)
</script>
<template>
  <div class="all-features guides-page">
    <InnerHero v-bind="hero" />
    <GuidePage/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="guidesFaq" />
  </div>
</template>
