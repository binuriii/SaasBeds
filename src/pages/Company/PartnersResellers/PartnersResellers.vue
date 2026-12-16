<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'


import {
  hero,
  partnersFaq
} from './PartnersResellers.js'
import PartnerTypes from './PartnerTypes/PartnerTypes.vue'
import PartnerBenefits from './PartnerBenefits/PartnerBenefits.vue'
import PartnerSteps from './PartnerSteps/PartnerSteps.vue'
import PartnerForm from './PartnerForm/PartnerForm.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />
    <PartnerTypes/>
    <PartnerBenefits/>
    <PartnerSteps/>
    <PartnerForm/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="partnersFaq" />

  </div>

</template>