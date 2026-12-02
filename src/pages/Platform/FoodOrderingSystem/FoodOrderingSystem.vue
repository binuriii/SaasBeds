<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  foodOrderingFaq
} from './FoodOrderingSystem.js'
import FoodOrderingValueIntro from './FoodOrderingValueIntro/FoodOrderingValueIntro.vue'
import FoodOrderingFeatureRows from './FoodOrderingFeatureRows/FoodOrderingFeatureRows.vue'
</script>

<template>
  <div class="all-features">

    <InnerHero v-bind="hero" />

    <FoodOrderingValueIntro/>

    <FoodOrderingFeatureRows/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="foodOrderingFaq" />

  </div>
</template>