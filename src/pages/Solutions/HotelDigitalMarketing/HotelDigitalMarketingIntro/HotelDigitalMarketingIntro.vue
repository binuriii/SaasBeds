<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  showcase,
  teamImage,
  marketingImage,
  features,
  dashboard
} from './HotelDigitalMarketingIntroData.js'
import './HotelDigitalMarketingIntro.css'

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
    <div ref="root" class="mahd" :class="{ 'mahd--visible': visible }">
      <div class="mahd__grid">
        <div class="mahd__left">
          <div class="mahd__heading mahd-reveal">
            <h2>{{ showcase.title }}</h2>
            <p class="lead">{{ showcase.description }}</p>
          </div>

          <div class="mahd__tags">
            <span
              v-for="(tag, index) in showcase.tags"
              :key="tag"
              class="mahd__tag"
              :style="{ '--index': index }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mahd__bottom">
            <article class="mahd__portrait mahd-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="mahd__portrait-image"
                loading="lazy"
                decoding="async"
              />
              <div class="mahd__portrait-overlay"></div>
              <div class="mahd__portrait-content">
                <span class="mahd__portrait-label">{{ teamImage.label }}</span>
                <span class="mahd__portrait-caption">{{ teamImage.caption }}</span>
                <div class="mahd__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="mahd__info mahd-reveal">
              <h3>{{ features.title }}</h3>
              <ul class="mahd__list">
                <li
                  v-for="(item, index) in features.items"
                  :key="item.title"
                  class="mahd__item"
                  :style="{ '--index': index }"
                >
                  <span class="mahd__item-icon" aria-hidden="true">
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
                  <div class="mahd__item-text">
                    <strong>{{ item.title }}</strong>
                    <p>{{ item.description }}</p>
                  </div>
                </li>
              </ul>
            </article>
          </div>
        </div>

        <article class="mahd__visual mahd-reveal">
          <img
            v-if="marketingImage.src"
            :src="marketingImage.src"
            :alt="marketingImage.alt"
            class="mahd__mkt-image"
            loading="lazy"
            decoding="async"
          />
          <div class="mahd__visual-overlay"></div>

          <div class="mahd__dashboard">
            <div class="mahd__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="mahd__metric"
              >
                <span class="mahd__metric-label">{{ metric.label }}</span>
                <div class="mahd__metric-main">
                  <span
                    class="mahd__metric-value"
                    :class="{ 'mahd__metric-value--text': metric.value.length > 4 }"
                  >
                    {{ metric.value }}
                  </span>
                  <span class="mahd__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="mahd__chart">
              <div class="mahd__chart-header">
                <span>{{ dashboard.occupancy.label }}</span>
                <span class="mahd__chart-status">{{ dashboard.occupancy.value }}</span>
              </div>
              <div class="mahd__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.occupancy.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.occupancy.activeBars }"
                  :style="{ '--index': n }"
                ></span>
              </div>
            </div>
          </div>

          <div class="mahd__alerts">
            <div
              v-for="(alert, index) in dashboard.alerts"
              :key="alert.title"
              class="mahd__alert"
              :style="{ '--index': index }"
            >
              <span class="mahd__alert-icon" aria-hidden="true">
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
              <div class="mahd__alert-text">
                <strong>{{ alert.title }}</strong>
                <small>{{ alert.detail }}</small>
              </div>
              <span class="mahd__alert-time">{{ alert.time }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>