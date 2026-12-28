<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useReveal } from '../useReveal.js'
import {
  capabilitiesHeading,
  capabilities,
  featureLink
} from './AppCapabilities.js'
import './AppCapabilities.css'

const root = ref(null)
useReveal(root)
</script>

<template>
  <section
    ref="root"
    class="ad ad-cap section"
    aria-labelledby="ad-cap-title"
  >
    <div class="container">

      <header class="ad__head" data-ad-reveal>
        <h2 id="ad-cap-title">{{ capabilitiesHeading.title }}</h2>
        <p class="lead">{{ capabilitiesHeading.description }}</p>
      </header>

      <div class="ad-cap__grid">

        <article
          v-for="(item, index) in capabilities"
          :key="item.title"
          class="ad-card ad-cap__card"
          :style="{ '--tone': item.tone, '--delay': `${index * 80}ms` }"
          data-ad-reveal
        >

          <span class="ad-cap__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path :d="item.icon" />
            </svg>
          </span>

          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>

        </article>

        <article class="ad-card ad-cap__link" data-ad-reveal>

          <div>
            <h3>{{ featureLink.title }}</h3>
            <p>{{ featureLink.text }}</p>
          </div>

          <RouterLink :to="featureLink.href" class="btn">
            {{ featureLink.cta }}
          </RouterLink>

        </article>

      </div>

    </div>
  </section>
</template>
