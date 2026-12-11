<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'
import {
  valueIntro,
  platformPillar,
  growthPillar,
  images
} from './WhatWeBuild.js'
import './WhatWeBuild.css'

const root = ref(null)
let observer = null

onMounted(() => {
  if (!root.value) return

  const cards = root.value.querySelectorAll('[data-wwb-reveal]')
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    cards.forEach((card) => card.classList.add('is-visible'))
    return
  }

  root.value.classList.add('wwb--animated')

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    },
    { threshold: 0.08 }
  )

  cards.forEach((card) => observer.observe(card))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="wwb-intro wwbi-editorial"
      aria-labelledby="wwbi-title"
    >
      <div class="wwbi-grid">
        <!-- LEFT: editorial collage with POS_Tab.webp and Hotel_Exterior.webp -->
        <article class="wwbi-card wwbi-theme" data-wwb-reveal>
          <div class="wwbi-collage">
            <div class="wwbi-collage-copy">
              <p class="lead">{{ valueIntro.description }}</p>
              <figure class="wwbi-photo wwbi-photo--small">
                <img
                  :src="images.detail.src"
                  :alt="images.detail.alt"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </div>
            <figure class="wwbi-photo wwbi-photo--large">
              <img
                :src="images.feature.src"
                :alt="images.feature.alt"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
          <div class="wwbi-copy">
            <span class="wwbi-label">{{ platformPillar.badge }}</span>
            <h2 id="wwbi-title">{{ valueIntro.title }}</h2>
            <p class="wwbi-theme-note">{{ platformPillar.description }}</p>
          </div>
        </article>

        <!-- RIGHT: warm image composition with oversized curved photo crops -->
        <article class="wwbi-card wwbi-book" data-wwb-reveal>
          <img
            class="wwbi-backdrop"
            :src="images.backdrop.src"
            alt=""
            loading="lazy"
            decoding="async"
          />
          <div class="wwbi-book-shade" aria-hidden="true"></div>
          <figure class="wwbi-photo wwbi-orb wwbi-orb--top">
            <img
              :src="images.topRight.src"
              :alt="images.topRight.alt"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure class="wwbi-photo wwbi-orb wwbi-orb--bottom">
            <img
              :src="images.booking.src"
              :alt="images.booking.alt"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <img
            class="wwbi-resort-image"
            :src="images.resort.src"
            :alt="images.resort.alt"
            loading="lazy"
            decoding="async"
          />

          <div class="wwbi-book-content">
            <div class="wwbi-book-top">
              <span class="wwbi-label">{{ growthPillar.badge }}</span>
              <h3>{{ growthPillar.title }}</h3>
            </div>
            <p>{{ growthPillar.description }}</p>
            <div class="wwbi-book-bottom">
              <span class="wwbi-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </span>
              <ul class="wwbi-pills" aria-label="Platform capabilities">
                <li v-for="label in growthPillar.labels" :key="label">
                  {{ label }}
                </li>
              </ul>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>