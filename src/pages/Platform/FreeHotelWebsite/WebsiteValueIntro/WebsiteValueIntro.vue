<script setup>
import { ref } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { useWebsiteReveal } from '../components/useWebsiteReveal.js'
import { valueIntro, themes, booking, images } from './WebsiteValueIntroData.js'
import './WebsiteValueIntro.css'

const root = ref(null)
useWebsiteReveal(root)
</script>

<template>
  <CurvedSection tone="white">
    <div ref="root" class="fhw-intro fhwi-editorial" aria-labelledby="fhwi-title">
      <div class="fhwi-grid">
        <!-- LEFT: editorial collage with heading at the bottom -->
        <article class="fhwi-card fhwi-theme" data-fhw-reveal>
          <div class="fhwi-collage">
            <div class="fhwi-collage-copy">
              <p class="lead">{{ valueIntro.description }}</p>
              <figure class="fhwi-photo fhwi-photo--small">
                <img :src="images.detail.src" :alt="images.detail.alt" loading="lazy" decoding="async" />
              </figure>
            </div>
            <figure class="fhwi-photo fhwi-photo--large">
              <img :src="images.feature.src" :alt="images.feature.alt" loading="lazy" decoding="async" />
            </figure>
          </div>
          <div class="fhwi-copy">
            <span class="fhwi-label">{{ themes.title }}</span>
            <h2 id="fhwi-title">{{ valueIntro.title }}</h2>
            <p class="fhwi-theme-note">{{ themes.description }}</p>
          </div>
        </article>

        <!-- RIGHT: warm image composition with oversized curved photo crops -->
        <article class="fhwi-card fhwi-book" data-fhw-reveal>
          <img class="fhwi-backdrop" :src="images.backdrop.src" alt="" loading="lazy" decoding="async" />
          <div class="fhwi-book-shade" aria-hidden="true"></div>
          <figure class="fhwi-photo fhwi-orb fhwi-orb--top">
            <img
              :src="images.topRight.src"
              :alt="images.topRight.alt"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure class="fhwi-photo fhwi-orb fhwi-orb--bottom">
            <img :src="images.booking.src" :alt="images.booking.alt" loading="lazy" decoding="async" />
          </figure>
          <img
            class="fhwi-resort-image"
            :src="images.resort.src"
            :alt="images.resort.alt"
            loading="lazy"
            decoding="async"
          />

          <div class="fhwi-book-content">
            <div class="fhwi-book-top">
              <span class="fhwi-label">Booking engine built in</span>
              <h3>{{ booking.title }}</h3>
            </div>
            <p>{{ booking.description }}</p>
            <div class="fhwi-book-bottom">
              <span class="fhwi-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M7 3v4m10-4v4M3 10h18m-13 5 3 3 5-5" />
                </svg>
              </span>
              <ul class="fhwi-pills" aria-label="Booking features">
                <li v-for="label in booking.labels" :key="label">{{ label }}</li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
