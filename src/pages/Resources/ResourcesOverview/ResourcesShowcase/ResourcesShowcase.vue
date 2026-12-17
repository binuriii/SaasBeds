
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  showcase,
  teamImage,
  hotelImage,
  platformInfo,
  dashboard
} from './ResourcesShowcaseData.js'

import './ResourcesShowcase.css'

const root = ref(null)
const visible = ref(false)

let observer = null

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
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
      class="rsh"
      :class="{ 'rsh--visible': visible }"
    >

      <div class="rsh__grid">

        <!-- LEFT CONTENT -->

        <div class="rsh__left">

          <div class="rsh__heading rsh-reveal">

            <div class="rsh__heading-row">
              <h2>{{ showcase.title }}</h2>
            </div>

            <p class="lead">
              {{ showcase.description }}
            </p>

          </div>

          <!-- RESOURCE TAGS -->

          <div class="rsh__tags">

            <span
              v-for="(feature, index) in showcase.features"
              :key="feature"
              class="rsh__tag"
              :style="{ '--index': index }"
            >
              {{ feature }}
            </span>

          </div>

          <!-- BOTTOM LEFT -->

          <div class="rsh__bottom">

            <article class="rsh__portrait rsh-reveal">

              <img
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="rsh__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="rsh__portrait-overlay"></div>

              <div class="rsh__portrait-content">

                <span class="rsh__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="rsh__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <div
                  class="rsh__portrait-progress"
                  aria-hidden="true"
                >
                  <span></span>
                </div>

              </div>

            </article>

            <article class="rsh__info rsh-reveal">

              <div class="rsh__info-top">

                <h3>{{ platformInfo.title }}</h3>

                <p class="rsh__subtitle">
                  {{ platformInfo.subtitle }}
                </p>

                <div class="rsh__highlight">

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

              <div class="rsh__info-bottom">

                <p class="rsh__info-description">
                  {{ platformInfo.description }}
                </p>

              </div>

            </article>

          </div>

        </div>

        <!-- RIGHT IMAGE -->

        <article class="rsh__visual rsh-reveal">

          <img
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="rsh__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="rsh__visual-overlay"></div>

          <!-- FLOATING DASHBOARD -->

          <div class="rsh__dashboard">

            <div class="rsh__metrics">

              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="rsh__metric"
              >

                <span class="rsh__metric-label">
                  {{ metric.label }}
                </span>

                <div class="rsh__metric-main">

                  <span class="rsh__metric-value">
                    {{ metric.value }}
                  </span>

                  <span class="rsh__metric-unit">
                    {{ metric.unit }}
                  </span>

                </div>

              </div>

            </div>

            <div class="rsh__chart">

              <div class="rsh__chart-header">

                <span>{{ dashboard.label }}</span>

                <span class="rsh__chart-status">
                  <i></i>
                  Explore
                </span>

              </div>

              <div
                class="rsh__bars"
                aria-hidden="true"
              >

                <span
                  v-for="n in dashboard.bars"
                  :key="n"
                  :class="{
                    'is-active': n <= dashboard.activeBars
                  }"
                  :style="{ '--index': n }"
                ></span>

              </div>

            </div>

          </div>

        </article>

      </div>

    </div>

  </CurvedSection>
</template>
