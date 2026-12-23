<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import { seo, hero, customerFaq } from './CustomerStories.js'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import Stories from './Stories/Stories.vue'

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
    <Stories/>
    <AppShowcase />
    <FAQ v-bind="customerFaq" />
  </div>
</template>