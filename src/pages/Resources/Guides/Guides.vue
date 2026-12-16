<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import GuidesShowcase from './GuidesShowcase/GuidesShowcase.vue'
import GuidesFeatures from './GuidesFeatures/GuidesFeatures.vue'
import { hero, seo, guidesFaq, useGuidesSeo } from './Guides.js'
useGuidesSeo(() => seo)
</script>
<template>
  <div class="all-features guides-page">
    <InnerHero v-bind="hero" />
    <GuidesShowcase />
    <GuidesFeatures />
    <FAQ v-bind="guidesFaq" />
  </div>
</template>
