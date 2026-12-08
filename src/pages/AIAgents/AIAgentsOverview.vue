<script setup>
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../components/FAQ/FAQ.vue'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  aiAgentsFaq
} from './AIAgentsOverview.js'
import AIAgentsShowcase from './AIAgentsShowcase/AIAgentsShowcase.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <AIAgentsShowcase/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="aiAgentsFaq" />

  </div>

</template>