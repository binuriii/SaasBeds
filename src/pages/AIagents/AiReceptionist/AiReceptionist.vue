<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import { seo, hero, aiReceptionistFaq } from './AiReceptionist.js'
import ValueIntro from './ValueIntro/ValueIntro.vue'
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
  <div class="ai-receptionist-page">
    <InnerHero v-bind="hero" />
    <ValueIntro />
    <FeatureSection />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="aiReceptionistFaq" />
  </div>
</template>