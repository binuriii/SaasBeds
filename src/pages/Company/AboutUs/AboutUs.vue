<script setup>
import { onMounted } from 'vue'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'

import { seo, hero, aboutUsFaq } from './AboutUs.js'
import OurStory from './OurStory/OurStory.vue'
import WhatWeBuild from './WhatWeBuild/WhatWeBuild.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import OurTeam from './OurTeam/OurTeam.vue'
import OfficeDirectory from './OfficeDirectory/OfficeDirectory.vue'

onMounted(() => {
  document.title = seo.title

  let metaDescription = document.querySelector('meta[name="description"]')
  if (!metaDescription) {
    metaDescription = document.createElement('meta')
    metaDescription.setAttribute('name', 'description')
    document.head.appendChild(metaDescription)
  }
  metaDescription.setAttribute('content', seo.description)
})
</script>

<template>
  <div class="about-us-page">
    <InnerHero v-bind="hero" />
    <OurStory />
    <WhatWeBuild/>
    <OurTeam/>
    <OfficeDirectory/>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="aboutUsFaq" />
  </div>
</template>