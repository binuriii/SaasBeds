<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import {
  hero,
  inventoryProcurementFaq
} from './InventoryProcurement.js'
import InventoryProcurementShowcase from './InventoryProcurementShowcase/InventoryProcurementShowcase.vue'
import InventoryProcurementFeatures from './InventoryProcurementFeatures/InventoryProcurementFeatures.vue'
</script>

<template>
  <div class="all-features">

    <InnerHero v-bind="hero" />
    <InventoryProcurementShowcase/>
    <InventoryProcurementFeatures/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="inventoryProcurementFaq" />

  </div>
</template>