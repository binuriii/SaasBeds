<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import {
  showcase,
  teamImage,
  hotelImage,
  platformInfo,
  dashboard
} from './InventoryProcurementShowcaseData.js'
import './InventoryProcurementShowcase.css'

const root = ref(null)
const visible = ref(false)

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
    <div ref="root" class="ips" :class="{ 'ips--visible': visible }">
      <div class="ips__grid">

        <!-- LEFT SIDE -->
        <div class="ips__left">

          <div class="ips__heading ips-reveal">
            <div class="ips__heading-row">
              <h2>{{ showcase.title }}</h2>
            </div>

            <p class="lead">{{ showcase.description }}</p>

          </div>

          <div class="ips__tags">
            <span
              v-for="(feature, index) in showcase.features"
              :key="feature"
              class="ips__tag"
              :style="{ '--index': index }"
            >
              {{ feature }}
            </span>
          </div>

          <div class="ips__bottom">
            <article class="ips__portrait ips-reveal">
              <img
                v-if="teamImage.src"
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="ips__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="ips__portrait-overlay"></div>

              <div class="ips__portrait-content">
                <span class="ips__portrait-label">{{ teamImage.label }}</span>
                <span class="ips__portrait-caption">{{ teamImage.caption }}</span>

                <div class="ips__portrait-progress" aria-hidden="true">
                  <span></span>
                </div>
              </div>
            </article>

            <article class="ips__info ips-reveal">
              <div class="ips__info-top">
                <h3>{{ platformInfo.title }}</h3>

                <div class="ips__points">
                  <div
                    v-for="point in platformInfo.points"
                    :key="point.title"
                    class="ips__point"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8 12 3 3 5-6" />
                    </svg>

                    <div class="ips__point-body">
                      <span class="ips__point-title">{{ point.title }}</span>
                      <span class="ips__point-text">{{ point.text }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>

        <!-- RIGHT SIDE -->
        <article class="ips__visual ips-reveal">
          <img
            v-if="hotelImage.src"
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="ips__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="ips__visual-overlay"></div>

          <div class="ips__dashboard">
            <div class="ips__metrics">
              <div
                v-for="metric in dashboard.metrics"
                :key="metric.label"
                class="ips__metric"
              >
                <span class="ips__metric-label">{{ metric.label }}</span>

                <div class="ips__metric-main">
                  <span class="ips__metric-value">{{ metric.value }}</span>
                  <span class="ips__metric-unit">{{ metric.unit }}</span>
                </div>
              </div>
            </div>

            <div class="ips__chart">
              <div class="ips__chart-header">
                <span>{{ dashboard.label }}</span>

                <span class="ips__chart-status">
                  <i></i>
                  {{ dashboard.status }}
                </span>
              </div>

              <div class="ips__bars" aria-hidden="true">
                <span
                  v-for="n in dashboard.bars"
                  :key="n"
                  :class="{ 'is-active': n <= dashboard.activeBars }"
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