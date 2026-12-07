<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  paymentsFaq
} from './Payments.js'
import PaymentValueIntro from './PaymentValueIntro/PaymentValueIntro.vue'
import HotelPaymentFeatureRows from './HotelPaymentFeatureRows/HotelPaymentFeatureRows.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <PaymentValueIntro/>

    <HotelPaymentFeatureRows/>
    
    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="paymentsFaq" />

  </div>

</template>