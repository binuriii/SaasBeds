<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { valueIntroData } from './ValueIntro.js'
import './ValueIntro.css'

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
      if (entry.isIntersecting) {
        visible.value = true
      }
    },
    {
      threshold: 0.1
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
      class="vi-sec"
      :class="{ 'vi-sec--visible': visible }"
    >
      <!-- Centered Section Heading -->
      <div class="vi-sec__header vi-reveal">
        <span class="vi-sec__eyebrow">{{ valueIntroData.eyebrow }}</span>
        <h2>{{ valueIntroData.heading }}</h2>
      </div>

      <!-- 3-Card Bento Grid matching layout reference (no button) -->
      <div class="vi-sec__bento">
        <!-- Card 1: No more searching screens -->
        <article
          class="vi-card vi-card--blue-tint vi-reveal"
        >
          <div class="vi-card__head">
            <h3>{{ valueIntroData.topCards[0].title }}</h3>
            <p>{{ valueIntroData.topCards[0].description }}</p>
          </div>

          <div class="vi-card__mockup-area">
            <div class="vi-mock-panel">
              <div class="vi-mock-panel__top">
                <span class="vi-mock-panel__title">
                  {{ valueIntroData.topCards[0].mockup.headerTitle }}
                </span>
                <span class="vi-mock-panel__pill">
                  {{ valueIntroData.topCards[0].mockup.status }}
                </span>
              </div>

              <div class="vi-mock-panel__prompt">
                {{ valueIntroData.topCards[0].mockup.prompt }}
              </div>

              <div class="vi-mock-panel__list">
                <div
                  v-for="item in valueIntroData.topCards[0].mockup.items"
                  :key="item.label"
                  class="vi-mock-panel__row"
                >
                  <div>
                    <span class="vi-mock-panel__room">{{ item.label }}</span>
                    <span class="vi-mock-panel__price">{{ item.price }}</span>
                  </div>
                  <span class="vi-mock-panel__tag">{{ item.tag }}</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- Card 2: Drafts, not guesses -->
        <article
          class="vi-card vi-card--ice-tint vi-reveal"
        >
          <div class="vi-card__head">
            <h3>{{ valueIntroData.topCards[1].title }}</h3>
            <p>{{ valueIntroData.topCards[1].description }}</p>
          </div>

          <div class="vi-card__mockup-area">
            <div class="vi-mock-draft">
              <div class="vi-mock-draft__header">
                <span class="vi-mock-draft__badge">
                  {{ valueIntroData.topCards[1].mockup.badge }}
                </span>
                <span class="vi-mock-draft__note">
                  {{ valueIntroData.topCards[1].mockup.note }}
                </span>
              </div>

              <div class="vi-mock-draft__query">
                {{ valueIntroData.topCards[1].mockup.query }}
              </div>

              <div class="vi-mock-draft__rows">
                <div class="vi-mock-draft__line">
                  <span>Subtotal</span>
                  <span>{{ valueIntroData.topCards[1].mockup.subtotal }}</span>
                </div>
                <div class="vi-mock-draft__line">
                  <span>Taxes & Service</span>
                  <span>{{ valueIntroData.topCards[1].mockup.taxes }}</span>
                </div>
                <div class="vi-mock-draft__total">
                  <span>Total</span>
                  <span>{{ valueIntroData.topCards[1].mockup.total }}</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        <!-- Card 3 (Bottom Full-Width): Answers for managers too (No Button) -->
        <article class="vi-wide vi-reveal">
          <div class="vi-wide__left">
            <h3>{{ valueIntroData.bottomCard.title }}</h3>
            <p class="vi-wide__desc">
              {{ valueIntroData.bottomCard.description }}
            </p>

            <ul class="vi-wide__list">
              <li
                v-for="bullet in valueIntroData.bottomCard.bullets"
                :key="bullet"
              >
                <span class="vi-wide__check" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span>{{ bullet }}</span>
              </li>
            </ul>
          </div>

          <!-- Right Console Dashboard Preview -->
          <div class="vi-wide__console">
            <div class="vi-wide__console-bar">
              <span class="vi-wide__mode">
                <span class="vi-wide__mode-dot" aria-hidden="true"></span>
                <span>{{ valueIntroData.bottomCard.consolePreview.modeLabel }}</span>
              </span>
              <span class="vi-wide__live">
                {{ valueIntroData.bottomCard.consolePreview.liveTag }}
              </span>
            </div>

            <div class="vi-wide__question">
              "{{ valueIntroData.bottomCard.consolePreview.question }}"
            </div>

            <div class="vi-wide__kpis">
              <div
                v-for="kpi in valueIntroData.bottomCard.consolePreview.kpis"
                :key="kpi.label"
                class="vi-wide__kpi"
              >
                <span class="vi-wide__kpi-label">{{ kpi.label }}</span>
                <span class="vi-wide__kpi-val">{{ kpi.value }}</span>
                <span class="vi-wide__kpi-delta">{{ kpi.delta }}</span>
              </div>
            </div>

            <div class="vi-wide__rows">
              <div
                v-for="row in valueIntroData.bottomCard.consolePreview.breakdownRows"
                :key="row.name"
                class="vi-wide__row"
              >
                <span>{{ row.name }}</span>
                <span>{{ row.stat }}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </CurvedSection>
</template>