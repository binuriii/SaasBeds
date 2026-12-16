<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  showcase,
  teamImage,
  homeImage,
  features,
  dashboard
} from './HomeRentalsIntroData.js'
import './HomeRentalsIntro.css'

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
    <div ref="root" class="mahr" :class="{ 'mahr--visible': visible }">
      <div class="mahr__grid">
        <div class="mahr__left">
          <div class="mahr__heading mahr-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="mahr__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mahr__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mahr__bottom">
            <article class="mahr__portrait mahr-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mahr__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="mahr__portrait-overlay"></div>
              <div class="mahr__portrait-content">
                <span class="mahr__portrait-label">{{ teamImage.label }}</span>
                <span class="mahr__portrait-caption">{{ teamImage.caption }}</span>
                <div class="mahr__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="mahr__info mahr-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="mahr__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mahr__item"
                  :style="{ '--index': index }"
                >
                  <span class="mahr__item-icon" aria-hidden="true">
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
                  <div class="mahr__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <article class="mahr__visual mahr-reveal">
          <img
            v-if="homeImage.src"
            :src="homeImage.src"
            :alt="homeImage.alt"
            class="mahr__home-image"
            loading="lazy"
            decoding="async"
          />
          <div class="mahr__visual-overlay"></div>

          <div class="mahr__dashboard">
            <div class="mahr__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mahr__metric"
              >
                <span class="mahr__metric-label">{{ metric.label }}</span>
                <div class="mahr__metric-main">
                  <span class="mahr__metric-value">{{ metric.value }}</span>
                  <span class="mahr__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="mahr__chart">
              <div class="mahr__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="mahr__chart-status">{{ dashboard.occupancy.value }}</span>
              </div>
              <div class="mahr__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="mahr__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mahr__alert"
              :style="{ '--index': index }"
            >
              <span class="mahr__alert-icon" aria-hidden="true">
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
              <div class="mahr__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="mahr__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>
