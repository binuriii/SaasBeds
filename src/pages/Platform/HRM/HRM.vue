<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import HrmValueIntro from './HrmValueIntro/HrmValueIntro.vue'
import HrmWorkflow from './HrmWorkflow/HrmWorkflow.vue'
import HrmFeatures from './HrmFeatures/HrmFeatures.vue'
import { hero, hrmFaq, seo } from './HRM.js'

let previousTitle, previousDescription, meta, createdMeta = false
onMounted(() => {
  previousTitle = document.title
  document.title = seo.title
  meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
    createdMeta = true
  }
  previousDescription = meta.getAttribute('content')
  meta.setAttribute('content', seo.description)
})
onBeforeUnmount(() => {
  if (document.title === seo.title) document.title = previousTitle
  if (meta?.getAttribute('content') === seo.description) {
    if (createdMeta) meta.remove()
    else if (previousDescription === null) meta.removeAttribute('content')
    else meta.setAttribute('content', previousDescription)
  }
})
</script>

<template>
  <div class="all-features hrm-page">
    <InnerHero v-bind="hero" />
    <HrmValueIntro />
    <HrmWorkflow />
    <HrmFeatures />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="hrmFaq" />
    <section class="hrf section">
      <div class="container">
      <aside class="hrf-related" aria-label="Related features">
        <div><h3>Explore connected features</h3><div class="hrf-related-links">
          <RouterLink to="/features/hotel-property-management-system">Property Management System</RouterLink>
          <RouterLink to="/features/hotel-reports-analytics">Reports &amp; Analytics</RouterLink>
        </div></div>
        <a class="hrf-related-cta" href="https://saasbeds.com/book-a-demo/">Book a demo<span aria-hidden="true">↗</span></a>
      </aside>
      </div>
    </section>
  </div>
</template>
