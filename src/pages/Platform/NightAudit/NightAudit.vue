<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import { hero, nightAuditFaq } from './NightAudit.js'

import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import ValueIntro from './NightAuditValueIntro/NightAuditValueIntro.vue'

</script>

<template>
  <div class="all-features">

    <InnerHero v-bind="hero" />
    <ValueIntro/>
    <TestimonialsSection/>
    <AppShowcase/>
    <FAQ v-bind="nightAuditFaq" />

  </div>
</template>
