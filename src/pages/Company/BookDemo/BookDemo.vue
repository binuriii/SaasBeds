<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import { seo, hero, demoFaq } from './BookDemo.js'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import DemoForm from './DemoForm/DemoForm.vue'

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
    <DemoForm/>

    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="demoFaq" />
  </div>
</template>