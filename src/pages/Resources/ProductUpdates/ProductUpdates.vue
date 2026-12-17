<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import ProductUpdateIntro from './ProductUpdateIntro/ProductUpdateIntro.vue'
import ProductReleaseNotes from './ProductReleaseNotes/ProductReleaseNotes.vue'
import { hero, productUpdatesFaq } from './ProductUpdates.js'
</script>

<template>
  <div class="all-features product-updates-page">
    <InnerHero v-bind="hero" />
    <ProductUpdateIntro />
    <ProductReleaseNotes />
    <TestimonialsSection />
    <FAQ v-bind="productUpdatesFaq" />
  </div>
</template>