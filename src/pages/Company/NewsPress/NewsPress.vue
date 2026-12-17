<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import { hero, pressFaq } from './NewsPress.js'
import PressReleases from './PressReleases/PressReleases.vue'
import MediaCoverage from './MediaCoverage/MediaCoverage.vue'
import MediaKit from './MediaKit/MediaKit.vue'
</script>

<template>
  <div class="news-press">
    <InnerHero v-bind="hero" />
    <PressReleases/>
    <MediaCoverage/>
    <MediaKit/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="pressFaq" />
  </div>
</template>