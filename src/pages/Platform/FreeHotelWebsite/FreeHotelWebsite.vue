<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import WebsiteValueIntro from './WebsiteValueIntro/WebsiteValueIntro.vue'
import WebsiteFeatures from './WebsiteFeatures/WebsiteFeatures.vue'
import { hero, websiteFaq, seo, related } from './FreeHotelWebsite.js'
import './FreeHotelWebsite.css'
let previousTitle, previousDescription, meta, faqSchema
let createdMeta = false
onMounted(() => {
  previousTitle = document.title
  document.title = seo.title
  meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
    createdMeta = true
  }
  previousDescription = meta.getAttribute('content')
  meta.setAttribute('content', seo.description)
  faqSchema = document.createElement('script')
  faqSchema.type = 'application/ld+json'
  faqSchema.textContent = JSON.stringify({ '@context':'https://schema.org', '@type':'FAQPage', mainEntity:websiteFaq.items.map(item => ({ '@type':'Question', name:item.question, acceptedAnswer:{'@type':'Answer',text:item.answer} })) })
  document.head.appendChild(faqSchema)
})
onBeforeUnmount(() => {
  if (document.title === seo.title) document.title = previousTitle
  if (meta?.getAttribute('content') === seo.description) {
    if (createdMeta) meta.remove()
    else if (previousDescription === null) meta.removeAttribute('content')
    else meta.setAttribute('content', previousDescription)
  }
  faqSchema?.remove()
})
</script>
<template>
  <div class="all-features free-hotel-website-page">
    <InnerHero v-bind="hero" />
    <WebsiteValueIntro />
    <WebsiteFeatures />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="websiteFaq" />
  </div>
</template>
