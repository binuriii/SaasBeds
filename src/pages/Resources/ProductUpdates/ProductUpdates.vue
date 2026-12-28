<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import ProductUpdatesList from './ProductUpdatesList/ProductUpdatesList.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import { seo, hero, updatesFaq } from './ProductUpdates.js'

onMounted(() => {
  document.title = seo.title
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.head.appendChild(document.createElement('meta'))
    meta.name = 'description'
  }
  meta.content = seo.description
})
</script>

<template>
  <div class="all-features">
    <InnerHero v-bind="hero" />
    <ProductUpdatesList />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="updatesFaq" />
  </div>
</template>
