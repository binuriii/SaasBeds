<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import { hero, pmsFaq } from './PropertyManagementSystem.js'
import PmsValueIntro from './PmsValueIntro/PmsValueIntro.vue'
import PmsFeatureRows from './PmsFeatureRows/PmsFeatureRows.vue'
</script>
<template>
  <div class="all-features">
    <InnerHero v-bind="hero" />
    <PmsValueIntro />
    <PmsFeatureRows />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="pmsFaq" />
  </div>
</template>
