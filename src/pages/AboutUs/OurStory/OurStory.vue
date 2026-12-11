<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'

import {
  showcase,
  teamImage,
  hotelImage,
  features,
  dashboard
} from './OurStory.js'

import './OurStory.css'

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
      class="os-bev"
      :class="{ 'os-bev--visible': visible }"
    >

      <div class="os-bev__grid">

        <!-- =====================================
             LEFT SIDE
        ====================================== -->

        <div class="os-bev__left">

          <!-- Heading and paragraph -->

          <div class="os-bev__heading os-bev-reveal">

            <h2>
              {{ showcase.title }}
            </h2>

            <p class="lead">
              {{ showcase.description }}
            </p>

          </div>

          <!-- Feature tags -->

          <div class="os-bev__tags">

            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="os-bev__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>

          </div>

          <!-- =====================================
               BOTTOM LEFT AREA
          ====================================== -->

          <div class="os-bev__bottom">

            <!-- Small portrait image (OneCloudConsole.webp) -->

            <article class="os-bev__portrait os-bev-reveal">

              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="os-bev__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="os-bev__portrait-overlay"></div>

              <div class="os-bev__portrait-content">

                <span class="os-bev__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="os-bev__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <!-- Decorative animated line -->

                <div
                  class="os-bev__portrait-progress"
                  aria-hidden="true"
                >
                  <span></span>
                </div>

              </div>

            </article>

            <!-- Why We Started & Our Mission -->

            <article class="os-bev__info os-bev-reveal">

              <h3>
                {{ features.title }}
              </h3>

              <ul class="os-bev__list">

                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="os-bev__item"
                  :style="{ '--index': index }"
                >

                  <span class="os-bev__item-icon" aria-hidden="true">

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

                  <div class="os-bev__item-text">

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

        <article class="os-bev__visual os-bev-reveal">

          <img
            v-if="hotelImage.src"
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="os-bev__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="os-bev__visual-overlay"></div>

          <!-- Floating dashboard -->

          <div class="os-bev__dashboard">

            <div class="os-bev__metrics">

              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="os-bev__metric"
              >

                <span class="os-bev__metric-label">
                  {{ metric.label }}
                </span>

                <div class="os-bev__metric-main">

                  <span class="os-bev__metric-value">
                    {{ metric.value }}
                  </span>

                  <span class="os-bev__metric-unit">
                    {{ metric.unit }}
                  </span>

                </div>

              </div>

            </div>

            <!-- Regional cloud activity bars -->

            <div class="os-bev__chart">

              <div class="os-bev__chart-header">

                <span>{{ dashboard.activity.label }}</span>

                <span class="os-bev__chart-status">
                  {{ dashboard.activity.value }}
                </span>

              </div>

              <div
                class="os-bev__bars"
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

          <!-- Floating highlights -->

          <div class="os-bev__alerts">

            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.detail"
              class="os-bev__alert"
              :style="{ '--index': index }"
            >

              <span class="os-bev__alert-icon" aria-hidden="true">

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

              <div class="os-bev__alert-text">

                <strong>{{ alert.title }}</strong>

                <small>{{ alert.detail }}</small>

              </div>

              <span class="os-bev__alert-time">
                {{ alert.time }}
              </span>

            </div>

          </div>

        </article>

      </div>

    </div>

  </CurvedSection>
</template>