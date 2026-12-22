<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

import FAQ from '../../../components/FAQ/FAQ.vue'

import HelpCentreHero from './HelpCentreHero/HelpCentreHero.vue'
import HelpCentreTopics from './HelpCentreTopics/HelpCentreTopics.vue'
import HelpCentreStart from './HelpCentreStart/HelpCentreStart.vue'
import HelpCentreSupport from './HelpCentreSupport/HelpCentreSupport.vue'

import {
  seo,
  helpCentreFaq
} from './HelpCentreData.js'

import { useHelpSearch } from './useHelpSearch.js'

const { clearAll } = useHelpSearch()

let previousTitle = ''
let previousDescription = ''
let metaTag = null

/* Page title and meta description */

onMounted(() => {
  previousTitle = document.title
  document.title = seo.title

  metaTag = document.querySelector('meta[name="description"]')

  if (!metaTag) {
    metaTag = document.createElement('meta')
    metaTag.setAttribute('name', 'description')
    document.head.appendChild(metaTag)
  }

  previousDescription = metaTag.getAttribute('content') || ''
  metaTag.setAttribute('content', seo.description)
})

onBeforeUnmount(() => {
  document.title = previousTitle
  metaTag?.setAttribute('content', previousDescription)
  clearAll()
})
</script>

<template>
  <div class="all-features help-centre-page">

    <HelpCentreHero />

    <HelpCentreTopics />

    <HelpCentreStart />

    <HelpCentreSupport />

    <FAQ v-bind="helpCentreFaq" />

  </div>
</template>
