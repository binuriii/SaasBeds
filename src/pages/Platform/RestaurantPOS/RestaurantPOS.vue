<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  restaurantPOSFaq
} from './RestaurantPOS.js'
import RestaurantPosValueIntro from './RestaurantPosValueIntro/RestaurantPosValueIntro.vue'
import RestaurantPosRoomCharge from './RestaurantPosRoomCharge/RestaurantPosRoomCharge.vue'
import RestaurantPosFeatures from './RestaurantPosFeatures/RestaurantPosFeatures.vue'
</script>

<template>

  <div class="all-features">

    <InnerHero v-bind="hero" />

    <RestaurantPosValueIntro/>

    <RestaurantPosRoomCharge/>

    <RestaurantPosFeatures/>

    <TestimonialsSection />

    <AppShowcase />

    <FAQ v-bind="restaurantPOSFaq" />

  </div>

</template>