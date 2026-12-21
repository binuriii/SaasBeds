<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../components/FAQ/FAQ.vue'

import { seo, hero, pricingFaq } from './Pricing.js'
import AppShowcase from '../../components/AppShowcase/AppShowcase.vue'
import PricingPlans from './PricingPlans/PricingPlans.vue'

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
  <div class="about-us-page">
    <InnerHero v-bind="hero" />
    <PricingPlans/>

    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="pricingFaq" />
  </div>
</template>