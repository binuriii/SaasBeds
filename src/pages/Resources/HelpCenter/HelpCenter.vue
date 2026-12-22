<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import { hero, helpFaq } from './HelpCenter.js'
import Help from './Help/Help.vue'
import OfficeHelp from './OfficeHelp/OfficeHelp.vue'
</script>

<template>
  <div class="all-features guides-page">
    <InnerHero v-bind="hero" />
    <Help/>
    <OfficeHelp/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="helpFaq" />
  </div>
</template>