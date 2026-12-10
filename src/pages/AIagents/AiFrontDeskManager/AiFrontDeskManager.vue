<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import { seo, hero, aiFrontDeskFaq } from './AiFrontDeskManager.js'
import FeatureSection from './FeatureSection/FeatureSection.vue'

onMounted(() => {
  document.title = seo.title

  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', seo.description)
})
</script>

<template>
  <div class="ai-front-desk-page">
    <InnerHero v-bind="hero" />
    <FeatureSection />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="aiFrontDeskFaq" />
  </div>
</template>