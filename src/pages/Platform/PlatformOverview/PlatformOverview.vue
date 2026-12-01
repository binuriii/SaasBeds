<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import PlatformShowcase from './PlatformShowcase/PlatformShowcase.vue'
import PlatformDirectory from './PlatformDirectory/PlatformDirectory.vue'
import { hero, platformOverviewFaq } from './PlatformOverview.js'
</script>

<template>
  <div class="platform-overview">
    <InnerHero v-bind="hero" />
    <PlatformShowcase />
    <PlatformDirectory />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="platformOverviewFaq" />
  </div>
</template>
