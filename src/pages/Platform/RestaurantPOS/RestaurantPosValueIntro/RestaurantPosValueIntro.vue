<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  valueIntro,
  portrait,
  card
} from './RestaurantPosValueIntroData.js'

import './RestaurantPosValueIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

let observer = null

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    visible.value = true
    return
  }

  ready.value = true

  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    { threshold: 0.08 }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="rpv"
      :class="{
        'rpv--js': ready,
        'rpv--visible': visible
      }"
    >
      <div class="rpv__grid">

        <!-- LEFT CONTENT -->
        <div class="rpv__left rpv-reveal">
          <div class="rpv__heading">
            <h2>{{ valueIntro.title }}</h2>

            <p class="lead">{{ valueIntro.description }}</p>

            <ul class="rpv__tags">
              <li
                v-for="(tag, index) in valueIntro.tags"
                :key="tag"
                class="rpv__tag"
                :style="{ '--index': index }"
              >
                <span class="rpv__tag-dot" aria-hidden="true"></span>
                {{ tag }}
              </li>
            </ul>
          </div>
                  <!-- LEFT CONTENT -->
        <div class="rpv__left rpv-reveal">
          <div class="rpv__heading">
            <!-- ...h2, lead and tags unchanged... -->
          </div>

          <p v-if="valueIntro.builtFor" class="rpv__built">
            <strong>{{ valueIntro.builtFor.label }}</strong>
            {{ valueIntro.builtFor.items.join(' · ') }}
          </p>
        </div>
        </div>

        <!-- MIDDLE: FASTER SERVICE -->
        <article class="rpv__portrait rpv-reveal">
          <img
            v-if="portrait.image"
            :src="portrait.image"
            :alt="portrait.alt"
            class="rpv__portrait-image"
            loading="lazy"
            decoding="async"
          />

          <div class="rpv__portrait-overlay"></div>

          <span class="rpv__badge" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="m8 12 3 3 5-6" />
            </svg>
          </span>

          <div class="rpv__portrait-top">
            <h3>{{ portrait.title }}</h3>
            <p>{{ portrait.description }}</p>
          </div>

          <ul class="rpv__pills rpv__pills--glass">
            <li v-for="item in portrait.pills" :key="item">
              {{ item }}
            </li>
          </ul>
        </article>

        <!-- RIGHT: STOCK UNDER CONTROL -->
        <article class="rpv__card rpv-reveal">
          <span class="rpv__card-icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8" />
            </svg>
          </span>

          <div class="rpv__card-heading">
            <h3>{{ card.title }}</h3>
            <p>{{ card.description }}</p>
          </div>

          <div class="rpv__card-media">
            <img
              v-if="card.image"
              :src="card.image"
              :alt="card.alt"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div class="rpv__decoration" aria-hidden="true">
            <svg viewBox="0 0 320 200" fill="none">
              <path
                v-for="n in 12"
                :key="n"
                :d="`
                  M ${160 - n * 12} 210
                  Q ${160 - n * 18} ${110 - n * 12},
                    160 ${30 - n * 8}
                  Q ${160 + n * 18} ${110 - n * 12},
                    ${160 + n * 12} 210
                `"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </div>

          <ul class="rpv__pills">
            <li v-for="item in card.pills" :key="item">
              {{ item }}
            </li>
          </ul>
        </article>

      </div>
    </div>
  </CurvedSection>
</template>