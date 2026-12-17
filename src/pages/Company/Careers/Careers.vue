<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import { hero, careersFaq } from './Careers.js'
import WhyWorkHere from './WhyWorkHere/WhyWorkHere.vue'
import CurrentOpenings from './CurrentOpenings/CurrentOpenings.vue'
</script>

<template>
  <div class="all-features">

    <InnerHero v-bind="hero" />
    <WhyWorkHere/>
    <CurrentOpenings/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="careersFaq" />

  </div>
</template>