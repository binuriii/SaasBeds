<script setup>
import { onMounted } from 'vue'

import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import AppStoreShowcase from './AppStoreShowcase/AppStoreShowcase.vue'
import AppCapabilities from './AppCapabilities/AppCapabilities.vue'

import { hero, seo, appFaq } from './AppDownload.js'
import './shared.css'
import AppFeatureShowcase from './AppFeatureShowcase/AppFeatureShowcase.vue'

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
  <div class="app-download">
    <InnerHero v-bind="hero" />
    <AppStoreShowcase />
    <AppFeatureShowcase/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="appFaq" />
  </div>
</template>
