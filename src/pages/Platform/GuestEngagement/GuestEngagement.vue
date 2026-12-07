<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import TestimonialsSection from '../../../components/InnerPages/TestimonialsSection.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'
import GuestValueIntro from './GuestValueIntro/GuestValueIntro.vue'
import GuestFeatures from './GuestFeatures/GuestFeatures.vue'
import { hero, guestFaq, seo, related } from './GuestEngagement.js'
import './GuestEngagement.css'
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
  faqSchema.textContent = JSON.stringify({ '@context':'https://schema.org', '@type':'FAQPage', mainEntity:guestFaq.items.map(item => ({ '@type':'Question', name:item.question, acceptedAnswer:{'@type':'Answer',text:item.answer} })) })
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
  <div class="all-features guest-engagement-page">
    <InnerHero v-bind="hero" />
    <GuestValueIntro />
    <GuestFeatures />
    <TestimonialsSection />
    <AppShowcase />
    <FAQ v-bind="guestFaq" />
    <section class="section"><div class="container"><aside class="ge-related" aria-label="Related features">
      <div><h2>Make every stay the start of the next</h2><p>Explore the tools that support direct bookings and guest engagement.</p><div class="ge-related-links"><RouterLink v-for="item in related" :key="item.href" :to="item.href">{{ item.label }}</RouterLink></div></div>
      <a class="ge-related-cta" :href="hero.primaryHref">Book a demo <span aria-hidden="true">↗</span></a>
    </aside></div></section>
  </div>
</template>
