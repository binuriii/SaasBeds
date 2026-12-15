<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  showcase,
  teamImage,
  pmsImage,
  features,
  dashboard
} from './HotelPMSIntroData.js'
import './HotelPMSIntro.css'

const root = ref(null)
const visible = ref(false)
let observer = null

onMounted(() => {
  if (!root.value) return
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reducedMotion || !('IntersectionObserver' in window)) {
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
    <div ref="root" class="mapms" :class="{ 'mapms--visible': visible }">
      <div class="mapms__grid">
        <div class="mapms__left">
          <div class="mapms__heading mapms-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="mapms__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mapms__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mapms__bottom">
            <article class="mapms__portrait mapms-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mapms__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="mapms__portrait-overlay"></div>
              <div class="mapms__portrait-content">
                <span class="mapms__portrait-label">{{ teamImage.label }}</span>
                <span class="mapms__portrait-caption">{{ teamImage.caption }}</span>
                <div class="mapms__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="mapms__info mapms-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="mapms__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mapms__item"
                  :style="{ '--index': index }"
                >
                  <span class="mapms__item-icon" aria-hidden="true">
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
                  <div class="mapms__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <article class="mapms__visual mapms-reveal">
          <img
            v-if="pmsImage.src"
            :src="pmsImage.src"
            :alt="pmsImage.alt"
            class="mapms__pms-image"
            loading="lazy"
            decoding="async"
          />
          <div class="mapms__visual-overlay"></div>

          <div class="mapms__dashboard">
            <div class="mapms__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mapms__metric"
              >
                <span class="mapms__metric-label">{{ metric.label }}</span>
                <div class="mapms__metric-main">
                  <span class="mapms__metric-value">{{ metric.value }}</span>
                  <span class="mapms__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="mapms__chart">
              <div class="mapms__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="mapms__chart-status">{{ dashboard.occupancy.value }}</span>
              </div>
              <div class="mapms__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="mapms__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mapms__alert"
              :style="{ '--index': index }"
            >
              <span class="mapms__alert-icon" aria-hidden="true">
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
              <div class="mapms__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="mapms__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>