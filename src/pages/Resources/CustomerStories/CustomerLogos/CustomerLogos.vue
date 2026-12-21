<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { heading, logoCustomers } from './CustomerLogosData.js'
import { preview } from '../CustomerStories.js'
import { useCustomerReveal } from '../useCustomerPage.js'
import './CustomerLogos.css'
const root = ref(null)
useCustomerReveal(root)
const photo = customer => customer.cover || (!customer.approved ? customer.previewProperty : null)
</script>
<template>
  <CurvedSection tone="white">
    <div ref="root" class="cst-logos" aria-labelledby="cst-logos-title">
      <header class="cst-heading">
        <h2 id="cst-logos-title">{{ heading.title }}</h2>
        <p class="lead">{{ heading.description }}</p>
      </header>
      <div v-if="logoCustomers.length" class="cst-logos__grid">
        <component v-for="(customer,index) in logoCustomers" :key="customer.name"
          :is="customer.slug ? RouterLink : 'article'"
          v-bind="customer.slug ? {to:{name:'customer-story-detail',params:{hotel:customer.slug}}} : {}"
          class="cst-logos__item" data-cst-reveal :style="{'--step':index%4}">
          <img v-if="photo(customer)" class="cst-logos__bg" :src="photo(customer)" alt="" loading="lazy" decoding="async" />
          <div class="cst-logos__shade" aria-hidden="true"></div>
          <div class="cst-logos__content" data-cst-step>
            <img v-if="customer.logo && customer.approved" class="cst-logos__logo" :src="customer.logo" :alt="customer.name" loading="lazy" decoding="async"/>
            <svg v-else class="cst-logos__symbol" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 33V14l12-7 12 7v19M4 33h32M17 33v-7h6v7M12 17h4m8 0h4M12 22h4m8 0h4"/></svg>
            <strong>{{ customer.name }}</strong>
            <small v-if="!customer.approved">Illustrative image · Draft</small>
            <small v-else-if="customer.location">{{ customer.location }}</small>
          </div>
        </component>
      </div>
      <div v-else class="cst-empty">Customer profiles will appear after publication approval.</div>
      <p v-if="preview && logoCustomers.some(c => !c.approved)" class="cst-draft-note">Development preview · AI-generated hotel scenes are illustrative, not photographs of the named properties. Customer names and logos require approval.</p>
    </div>
  </CurvedSection>
</template>
