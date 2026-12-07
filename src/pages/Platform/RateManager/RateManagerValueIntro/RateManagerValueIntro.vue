<script setup>
import {
  ref,
  watch,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  showcase,
  teamImage,
  hotelImage,
  platformInfo,
  dashboard
} from './RateManagerValueIntroData.js'

import './RateManagerValueIntro.css'

const root = ref(null)
const visible = ref(false)

/* Rate card: switches between the two currencies */
const currency = ref(dashboard.currencies[0])

let observer = null
let timer = null
let reducedMotion = false
let userPicked = false

const stopSwitching = () => {
  clearInterval(timer)
  timer = null
}

const startSwitching = () => {
  if (timer || reducedMotion || userPicked) return

  timer = setInterval(() => {
    const list = dashboard.currencies
    const next = (list.indexOf(currency.value) + 1) % list.length
    currency.value = list[next]
  }, 3200)
}

/* Clicking a currency takes over, so the auto switch stops */
const selectCurrency = (code) => {
  userPicked = true
  stopSwitching()
  currency.value = code
}

watch(visible, (isVisible) => {
  if (isVisible) startSwitching()
  else stopSwitching()
})

/* =========================================
   SCROLL ANIMATION
========================================= */

onMounted(() => {
  if (!root.value) return

  reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (
    reducedMotion ||
    !('IntersectionObserver' in window)
  ) {
    visible.value = true
    return
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    {
      threshold: 0.08
    }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  stopSwitching()
})
</script>

<template>
  <CurvedSection tone="white">

    <div
      ref="root"
      class="fsh"
      :class="{ 'fsh--visible': visible }"
    >

      <div class="fsh__grid">

        <!-- LEFT SIDE -->

        <div class="fsh__left">

          <!-- Heading and paragraph -->

          <div class="fsh__heading fsh-reveal">

            <div class="fsh__heading-row">

              <h2>
                {{ showcase.title }}
              </h2>

            </div>

            <p class="lead">
              {{ showcase.description }}
            </p>

          </div>

          <!-- Feature tags -->

          <div class="fsh__tags">

            <span
              v-for="(feature, index) in showcase.features"
              :key="feature"
              class="fsh__tag"
              :style="{ '--index': index }"
            >
              {{ feature }}
            </span>

          </div>

          <!-- BOTTOM LEFT AREA -->

          <div class="fsh__bottom">

            <!-- Small portrait image -->

            <article class="fsh__portrait fsh-reveal">

              <img
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="fsh__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="fsh__portrait-overlay"></div>

              <div class="fsh__portrait-content">

                <span class="fsh__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="fsh__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <!-- Decorative animated line -->

                <div
                  class="fsh__portrait-progress"
                  aria-hidden="true"
                >
                  <span></span>
                </div>

              </div>

            </article>

            <!-- Supporting content -->

            <article class="fsh__info fsh-reveal">

              <div class="fsh__info-top">

                <h3>
                  {{ platformInfo.title }}
                </h3>

                <p class="fsh__subtitle">
                  {{ platformInfo.subtitle }}
                </p>

                <div class="fsh__highlight">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9"/>
                    <path d="m8 12 3 3 5-6"/>
                  </svg>

                  <span>
                    {{ platformInfo.highlight }}
                  </span>

                </div>

              </div>

              <div class="fsh__info-bottom">

                <p class="fsh__info-description">
                  {{ platformInfo.description }}
                </p>

              </div>

            </article>

          </div>

        </div>

        <!-- RIGHT SIDE — LARGE HOTEL IMAGE -->

        <article class="fsh__visual fsh-reveal">

          <img
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="fsh__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="fsh__visual-overlay"></div>

          <!-- Floating rate card -->

          <div class="fsh__dashboard">

            <div class="fsh__rates-head">

              <span class="fsh__rates-title">
                {{ dashboard.label }}
              </span>

              <div class="fsh__currency">

                <button
                  v-for="code in dashboard.currencies"
                  :key="code"
                  type="button"
                  class="fsh__currency-btn"
                  :class="{ 'is-active': currency === code }"
                  :aria-pressed="currency === code"
                  @click="selectCurrency(code)"
                >
                  {{ code }}
                </button>

              </div>

            </div>

            <ul class="fsh__rates">

              <li
                v-for="(season, index) in dashboard.seasons"
                :key="season.name"
                class="fsh__rate"
                :style="{ '--index': index }"
              >

                <div class="fsh__rate-info">
                  <strong>{{ season.name }}</strong>
                  <small>{{ season.range }}</small>
                </div>

                <div class="fsh__rate-bar" aria-hidden="true">
                  <span :style="{ '--level': season.level + '%' }"></span>
                </div>

                <div class="fsh__rate-price">
                  <small>{{ currency }}</small>
                  <span :key="currency + season.name">
                    {{ season.prices[currency] }}
                  </span>
                </div>

              </li>

            </ul>

            <div class="fsh__rates-log">

              <span class="fsh__chart-status">
                <i></i>
                {{ dashboard.log.status }}
              </span>

              <span>{{ dashboard.log.text }}</span>

            </div>

          </div>

        </article>

      </div>

    </div>

  </CurvedSection>
</template>