<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import IntegrationValueIntro from './IntegrationValueIntro/IntegrationValueIntro.vue'
import IntegrationDirectory from './IntegrationDirectory/IntegrationDirectory.vue'

import {
  hero,
  integrationsFaq
} from './Integrations.js'
</script>

<template>
  <div class="all-features integrations-page">

    <InnerHero v-bind="hero" />

    <IntegrationValueIntro />

    <IntegrationDirectory />

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="integrationsFaq" />

  </div>
</template>