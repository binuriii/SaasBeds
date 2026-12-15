<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import InnerHero from '../../../../components/InnerPages/InnerHero.vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import TestimonialsSection from '../../../../components/InnerPages/TestimonialsSection.vue'
import AppShowcase from '../../../../components/AppShowcase/AppShowcase.vue'
import FAQ from '../../../../components/FAQ/FAQ.vue'
import { integrationDetails, setupSteps, syncItems } from './IntegrationDetailsData.js'
import { demoHref } from '../Integrations.js'
import './IntegrationDetails.css'

const props = defineProps({
  channel: { type: String, required: true }
})
const detail = computed(() => integrationDetails[props.channel])
const otherChannels = computed(() => Object.values(integrationDetails).filter(item => item.slug !== props.channel))
</script>

<template>
  <div v-if="detail" class="all-features integration-details-page">
    <InnerHero :key="detail.slug" v-bind="detail.hero" />
    <CurvedSection tone="white">
      <section class="int-detail" aria-labelledby="int-detail-heading">
        <RouterLink to="/integrations" class="int-detail__back">← All integrations</RouterLink>
        <header class="int-detail__heading">
          <h2 id="int-detail-heading">How the connection works.</h2>
          <p class="lead">{{ detail.intro }}</p>
        </header>

        <div class="int-detail__frame">
          <article class="int-detail__sync">
            <div class="int-detail__brand" :style="{ '--brand': detail.color }">
              <strong>{{ detail.name }}</strong>
              <span aria-hidden="true">↔</span>
              <strong>SaaSBeds</strong>
            </div>
            <h3>What syncs</h3>
            <p>Typical data flow for supported OTA connections.</p>
            <div class="int-detail__sync-grid">
              <div v-for="item in syncItems" :key="item.title" class="int-detail__sync-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="item.icon"/></svg>
                <strong>{{ item.title }}</strong>
                <small>{{ item.description }}</small>
                <span>{{ item.direction }}</span>
              </div>
            </div>
          </article>
          <article class="int-detail__setup">
            <h3>How to connect</h3>
            <p>Confirm channel support before starting setup.</p>
            <ol>
              <li v-for="(step, index) in setupSteps" :key="step.title">
                <span class="int-detail__number">{{ String(index + 1).padStart(2, '0') }}</span>
                <div><h4>{{ step.title }}</h4><p>{{ step.description }}</p></div>
              </li>
            </ol>
          </article>
          <article class="int-detail__tips">
            <h3>Tips for {{ detail.name }}</h3>
            <ul>
              <li v-for="tip in detail.tips" :key="tip">
                <span aria-hidden="true">✓</span>{{ tip }}
              </li>
            </ul>
          </article>
          <article class="int-detail__cta">
            <h3>Connect with confidence.</h3>
            <p>Speak to our team about the right channels for your property.</p>
            <a :href="demoHref">Book a demo <span aria-hidden="true">↗</span></a>
          </article>
        </div>

        <nav class="int-detail__related" aria-label="Other integrations">
          <h3>Explore other channels</h3>
          <div>
            <RouterLink v-for="item in otherChannels" :key="item.slug" :to="`/integrations/${item.slug}`">{{ item.name }} <span aria-hidden="true">↗</span></RouterLink>
          </div>
        </nav>
      </section>
    </CurvedSection>
    <TestimonialsSection />
    <AppShowcase />
    <FAQ :key="detail.slug" v-bind="detail.faq" />
  </div>
</template>