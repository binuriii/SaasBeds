<script setup>
import { onMounted } from 'vue'

import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import FeatureHowItWorks from './FeatureHowItWorks/FeatureHowItWorks.vue'
import FeaturePortal from './FeaturePortal/FeaturePortal.vue'
import FeatureStatuses from './FeatureStatuses/FeatureStatuses.vue'
import FeatureCompleted from './FeatureCompleted/FeatureCompleted.vue'
import FeatureAccess from './FeatureAccess/FeatureAccess.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import { hero, seo, featureRequestsFaq } from './FeatureRequests.js'
import './shared.css'

onMounted(() => {
  document.title = seo.title

  let meta = document.querySelector('meta[name="description"]')

  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'description')
    document.head.appendChild(meta)
  }

  meta.setAttribute('content', seo.description)
})
</script>

<template>
  <div class="feature-requests">
    <InnerHero v-bind="hero" />
    <FeatureHowItWorks />
    <FeaturePortal />
    <FeatureStatuses />
    <FeatureCompleted />
    <FeatureAccess />
    <TestimonialsSection />
    <AppShowcase />
    <div id="faq">
      <FAQ v-bind="featureRequestsFaq" />
    </div>
  </div>
</template>
