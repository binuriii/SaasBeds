<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import { hero, contactFaq } from './ContactUs.js'
import ContactOfficeDirectory from './ContactOfficeDirectory/ContactOfficeDirectory.vue'
import ContactInquiry from './ContactInquiry/ContactInquiry.vue'
</script>

<template>
  <div class="all-features">

    <InnerHero v-bind="hero" />

    <ContactOfficeDirectory/>

    <ContactInquiry/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="contactFaq" />

  </div>
</template>