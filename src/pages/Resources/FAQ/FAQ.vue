<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import { hero, seo, faq, useGuidesSeo } from './FAQ.js'
import AddFaq from './AddFaq/AddFaq.vue'

useGuidesSeo(() => seo)
</script>

<template>
  <div class="all-features guides-page">
    <InnerHero v-bind="hero" />
    <AddFaq />
    <AppShowcase />
    <TestimonialsSection />
  </div>
</template>
