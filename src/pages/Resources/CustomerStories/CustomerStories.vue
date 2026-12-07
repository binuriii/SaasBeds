<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'

import AppShowcase from '../../../components/AppShowcase/AppShowcase.vue'

import FAQ from '../../../components/FAQ/FAQ.vue'

import CustomerStoriesShowcase from './CustomerStoriesShowcase/CustomerStoriesShowcase.vue'

import {
  hero,
  customerStoriesFaq
} from './CustomerStories.js'
</script>

<template>
  <div class="all-features">

    <InnerHero v-bind="hero" />

    <CustomerStoriesShowcase />

    <AppShowcase />

    <FAQ v-bind="customerStoriesFaq" />

  </div>
</template>