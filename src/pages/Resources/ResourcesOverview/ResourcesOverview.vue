<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import ResourcesShowcase from './ResourcesShowcase/ResourcesShowcase.vue'
import ResourcesDirectory from './ResourcesDirectory/ResourcesDirectory.vue'
import { hero, resourcesFaq } from './ResourcesOverview.js'
</script>

<template>
  <div class="all-features">
    <InnerHero v-bind="hero" />
    <ResourcesShowcase />
    <ResourcesDirectory />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ id="resources-faq" v-bind="resourcesFaq" />
  </div>
</template>
