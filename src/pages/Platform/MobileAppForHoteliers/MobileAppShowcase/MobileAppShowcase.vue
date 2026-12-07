<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  showcase,
  teamImage,
  hotelImage,
  features,
  dashboard
} from './MobileAppShowcase.js'

import './MobileAppShowcase.css'

const root = ref(null)
const visible = ref(false)

let observer = null

/* =========================================
   SCROLL ANIMATION
========================================= */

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
    {
      threshold: 0.08
    }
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
      class="mah"
      :class="{ 'mah--visible': visible }"
    >

      <div class="mah__grid">

        <!-- =====================================
             LEFT SIDE
        ====================================== -->

        <div class="mah__left">

          <!-- Heading and paragraph -->

          <div class="mah__heading mah-reveal">

            <h2>
              {{ showcase.title }}
            </h2>

            <p class="lead">
              {{ showcase.description }}
            </p>

          </div>

          <!-- Feature tags -->

          <div class="mah__tags">

            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mah__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>

          </div>

          <!-- =====================================
               BOTTOM LEFT AREA
          ====================================== -->

          <div class="mah__bottom">

            <!-- Small portrait image -->

            <article class="mah__portrait mah-reveal">

              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mah__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="mah__portrait-overlay"></div>

              <div class="mah__portrait-content">

                <span class="mah__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="mah__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <!-- Decorative animated line -->

                <div
                  class="mah__portrait-progress"
                  aria-hidden="true"
                >
                  <span></span>
                </div>

              </div>

            </article>

            <!-- The three features -->

            <article class="mah__info mah-reveal">

              <h3>
                {{ features.title }}
              </h3>

              <ul class="mah__list">

                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mah__item"
                  :style="{ '--index': index }"
                >

                  <span class="mah__item-icon" aria-hidden="true">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9"/>
                      <path d="m8 12 3 3 5-6"/>
                    </svg>

                  </span>

                  <div class="mah__item-text">

                    <strong>{{ item.title }}</strong>

                    <p>{{ item.description }}</p>

                  </div>

                </li>

              </ul>

            </article>

          </div>

        </div>

        <!-- =====================================
             RIGHT SIDE — LARGE IMAGE WITH APP MOCK
        ====================================== -->

        <article class="mah__visual mah-reveal">

          <img
            v-if="hotelImage.src"
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="mah__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="mah__visual-overlay"></div>

          <!-- Floating dashboard -->

          <div class="mah__dashboard">

            <div class="mah__metrics">

              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mah__metric"
              >

                <span class="mah__metric-label">
                  {{ metric.label }}
                </span>

                <div class="mah__metric-main">

                  <span class="mah__metric-value">
                    {{ metric.value }}
                  </span>

                  <span class="mah__metric-unit">
                    {{ metric.unit }}
                  </span>

                </div>

              </div>

            </div>

            <!-- Occupancy bars -->

            <div class="mah__chart">

              <div class="mah__chart-header">

                <span>{{ dashboard.occupancy.label }}</span>

                <span class="mah__chart-status">
                  {{ dashboard.occupancy.value }}
                </span>

              </div>

              <div
                class="mah__bars"
                aria-hidden="true"
              >

                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{
                    'is-active': n <= dashboard.occupancy.activeBars
                  }"
                  :style="{ '--index': n }"
                ></span>

              </div>

            </div>

          </div>

          <!-- Floating booking alerts -->

          <div class="mah__alerts">

            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mah__alert"
              :style="{ '--index': index }"
            >

              <span class="mah__alert-icon" aria-hidden="true">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7" />
                  <path d="M10 20a2 2 0 0 0 4 0" />
                </svg>

              </span>

              <div class="mah__alert-text">

                <strong>{{ alert.title }}</strong>

                <small>{{ alert.detail }}</small>

              </div>

              <span class="mah__alert-time">
                {{ alert.time }}
              </span>

            </div>

          </div>

        </article>

      </div>

    </div>

  </CurvedSection>
</template>