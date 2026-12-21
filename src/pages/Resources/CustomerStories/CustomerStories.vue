<script setup>
import InnerHero from '../../../components/InnerPages/InnerHero.vue'
import FAQ from '../../../components/FAQ/FAQ.vue'
import CustomerLogos from './CustomerLogos/CustomerLogos.vue'
import CustomerStoryCards from './CustomerStoryCards/CustomerStoryCards.vue'
import { hero, seo, customerFaq, preview } from './CustomerStories.js'
import { useCustomerSeo } from './useCustomerPage.js'
import './CustomerStories.css'
useCustomerSeo(() => ({...seo, robots:preview?'noindex, nofollow':'index, follow', faq:customerFaq.items}))
</script>
<template>
  <div class="all-features cst-page">
    <InnerHero v-bind="hero" />
    <CustomerStoryCards />
    <CustomerLogos />
    <FAQ id="customer-faq" v-bind="customerFaq" />
  </div>
</template>
