<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'


import {
  hero,
  partnersFaq
} from './PartnersResellers.js'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="partnersFaq" />

  </div>

</template>