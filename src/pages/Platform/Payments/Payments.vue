<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  paymentsFaq
} from './Payments.js'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <PaymentValueIntro/>
    
    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="paymentsFaq" />

  </div>

</template>