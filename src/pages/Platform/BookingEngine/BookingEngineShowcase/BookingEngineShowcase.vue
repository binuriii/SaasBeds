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
} from './BookingEngineShowcase.js'

import './BookingEngineShowcase.css'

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
      class="bev"
      :class="{ 'bev--visible': visible }"
    >

      <div class="bev__grid">

        <!-- =====================================
             LEFT SIDE
        ====================================== -->

        <div class="bev__left">

          <!-- Heading and paragraph -->

          <div class="bev__heading bev-reveal">

            <h2>
              {{ showcase.title }}
            </h2>

            <p class="lead">
              {{ showcase.description }}
            </p>

          </div>

          <!-- Feature tags -->

          <div class="bev__tags">

            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="bev__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>

          </div>

          <!-- =====================================
               BOTTOM LEFT AREA
          ====================================== -->

          <div class="bev__bottom">

            <!-- Small portrait image -->

            <article class="bev__portrait bev-reveal">

              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="bev__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="bev__portrait-overlay"></div>

              <div class="bev__portrait-content">

                <span class="bev__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="bev__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <!-- Decorative animated line -->

                <div
                  class="bev__portrait-progress"
                  aria-hidden="true"
                >
                  <span></span>
                </div>

              </div>

            </article>

            <!-- The three features -->

            <article class="bev__info bev-reveal">

              <h3>
                {{ features.title }}
              </h3>

              <ul class="bev__list">

                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="bev__item"
                  :style="{ '--index': index }"
                >

                  <span class="bev__item-icon" aria-hidden="true">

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

                  <div class="bev__item-text">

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

        <article class="bev__visual bev-reveal">

          <img
            v-if="hotelImage.src"
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="bev__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="bev__visual-overlay"></div>

          <!-- Floating dashboard -->

          <div class="bev__dashboard">

            <div class="bev__metrics">

              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="bev__metric"
              >

                <span class="bev__metric-label">
                  {{ metric.label }}
                </span>

                <div class="bev__metric-main">

                  <span class="bev__metric-value">
                    {{ metric.value }}
                  </span>

                  <span class="bev__metric-unit">
                    {{ metric.unit }}
                  </span>

                </div>

              </div>

            </div>

            <!-- Booking activity bars -->

            <div class="bev__chart">

              <div class="bev__chart-header">

                <span>{{ dashboard.activity.label }}</span>

                <span class="bev__chart-status">
                  {{ dashboard.activity.value }}
                </span>

              </div>

              <div
                class="bev__bars"
                aria-hidden="true"
              >

                <span
                  v-for="n in dashboard.activity.bars"
                  :key="n"
                  :class="{
                    'is-active': n <= dashboard.activity.activeBars
                  }"
                  :style="{ '--index': n }"
                ></span>

              </div>

            </div>

          </div>

          <!-- Floating booking alerts -->

          <div class="bev__alerts">

            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.detail"
              class="bev__alert"
              :style="{ '--index': index }"
            >

              <span class="bev__alert-icon" aria-hidden="true">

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

              <div class="bev__alert-text">

                <strong>{{ alert.title }}</strong>

                <small>{{ alert.detail }}</small>

              </div>

              <span class="bev__alert-time">
                {{ alert.time }}
              </span>

            </div>

          </div>

        </article>

      </div>

    </div>

  </CurvedSection>
</template>