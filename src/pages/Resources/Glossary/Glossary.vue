<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import GlossaryDirectory from './GlossaryDirectory/GlossaryDirectory.vue'
import GlossaryCTA from './GlossaryCTA/GlossaryCTA.vue'

import {
  hero,
  glossaryFaq
} from './Glossary.js'
</script>

<template>
  <div class="all-features glossary-page">

    <InnerHero v-bind="hero" />

    <GlossaryDirectory />

    <GlossaryCTA />

    <TestimonialsSection />

    <FAQ v-bind="glossaryFaq" />

  </div>
</template>