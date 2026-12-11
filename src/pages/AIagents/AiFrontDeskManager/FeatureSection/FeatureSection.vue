<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  featuresHeading,
  propertyKnowledge,
  liveRates,
  bookingGuide,
  suggestExtras,
  staffEscalation
} from './FeatureSection.js'

import './FeatureSection.css'

const root = ref(null)

const escalationState = (item) => {
  if (item.level <= item.threshold * 0.6) return 'is-critical'
  if (item.level <= item.threshold * 1.4) return 'is-low'
  return 'is-ok'
}

let observer = null

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-fdm-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('fdm--animated')

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('is-visible', entry.isIntersecting)
      })
    },
    { threshold: 0 }
  )

  elements.forEach((el) => observer.observe(el))
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section class="fdm-section section" aria-labelledby="fdm-title">
    <div class="container">
      <div ref="root" class="fdm">

        <header class="fdm__heading" data-fdm-reveal>
          <h2 id="fdm-title">{{ featuresHeading.title }}</h2>
          <p class="lead">{{ featuresHeading.description }}</p>
        </header>

        <div class="fdm__grid">

          <!-- 01 KNOWS YOUR PROPERTY -->
          <article class="fdm-card fdm-knowledge" data-fdm-reveal style="--delay: 0ms">
            <div class="fdm-card__head">
              <div>
                <h3>{{ propertyKnowledge.title }}</h3>
                <p>{{ propertyKnowledge.text }}</p>
              </div>
              <span class="fdm-pill fdm-pill--glass">
                <span class="fdm-dot"></span>
                {{ propertyKnowledge.pill }}
              </span>
            </div>

            <ol class="fdm-timeline">
              <li
                v-for="(step, index) in propertyKnowledge.steps"
                :key="step.label"
                class="fdm-timeline__item fdm-stagger"
                :class="{ 'is-open': step.status === 'Open' }"
                :style="{ '--index': index }"
              >
                <span class="fdm-timeline__node">
                  <svg
                    v-if="step.status === 'Done'"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                  <span v-else>{{ index + 1 }}</span>
                </span>

                <span class="fdm-timeline__body">
                  <span class="fdm-timeline__label">{{ step.label }}</span>
                  <span class="fdm-timeline__meta">{{ step.who }} · {{ step.time }}</span>
                </span>

                <span class="fdm-timeline__status">{{ step.status }}</span>
              </li>
            </ol>
          </article>

          <!-- 02 LIVE AVAILABILITY AND PRICES -->
          <article class="fdm-card fdm-rates" data-fdm-reveal style="--delay: 100ms">
            <div class="fdm-card__head">
              <div>
                <h3>{{ liveRates.title }}</h3>
                <p>{{ liveRates.text }}</p>
              </div>
              <span class="fdm-pill">{{ liveRates.pill }}</span>
            </div>

            <div class="fdm-chipgroup">
              <span class="fdm-chipgroup__label">Rooms</span>
              <span
                v-for="(room, index) in liveRates.roomTypes"
                :key="room"
                class="fdm-chip fdm-chip--room fdm-stagger"
                :style="{ '--index': index }"
              >{{ room }}</span>
            </div>

            <div class="fdm-chipgroup">
              <span class="fdm-chipgroup__label">Plans</span>
              <span
                v-for="(plan, index) in liveRates.mealPlans"
                :key="plan"
                class="fdm-chip fdm-chip--meal fdm-stagger"
                :style="{ '--index': index + 2 }"
              >{{ plan }}</span>
            </div>

            <div class="fdm-items">
              <div
                v-for="(item, index) in liveRates.items"
                :key="item.name"
                class="fdm-item fdm-stagger"
                :style="{ '--index': index + 4 }"
              >
                <span class="fdm-item__name">{{ item.name }}</span>
                <span class="fdm-item__tags">
                  <span class="fdm-tag">{{ item.roomType }}</span>
                  <span class="fdm-tag fdm-tag--alt">{{ item.mealPlan }}</span>
                </span>
              </div>
            </div>
          </article>

          <!-- 03 GUIDES GUESTS TO BOOK -->
          <article class="fdm-card fdm-guide" data-fdm-reveal style="--delay: 150ms">
            <div class="fdm-card__head">
              <div>
                <h3>{{ bookingGuide.title }}</h3>
                <p>{{ bookingGuide.text }}</p>
              </div>
              <span class="fdm-pill">{{ bookingGuide.pill }}</span>
            </div>

            <div class="fdm-guide-list">
              <div
                v-for="(step, index) in bookingGuide.items"
                :key="step.name"
                class="fdm-guide-row fdm-stagger"
                :style="{ '--index': index }"
              >
                <span class="fdm-guide-row__avatar" :class="`fdm-guide-row__avatar--${index}`">
                  {{ index + 1 }}
                </span>

                <span class="fdm-guide-row__body">
                  <span class="fdm-guide-row__name">{{ step.name }}</span>
                  <span class="fdm-guide-row__meta">{{ step.detail }}</span>
                </span>

                <span class="fdm-spark" aria-hidden="true">
                  <span
                    v-for="(h, i) in step.history"
                    :key="i"
                    :style="{ '--h': h + '%', '--i': i }"
                  ></span>
                </span>
              </div>
            </div>
          </article>

          <!-- 04 SUGGESTS EXTRAS -->
          <article class="fdm-card fdm-extras" data-fdm-reveal style="--delay: 0ms">
            <div class="fdm-card__head">
              <div>
                <h3>{{ suggestExtras.title }}</h3>
                <p>{{ suggestExtras.text }}</p>
              </div>
              <span class="fdm-pill">{{ suggestExtras.pill }}</span>
            </div>

            <div class="fdm-move fdm-stagger" style="--index: 0">
              <span class="fdm-node">{{ suggestExtras.from }}</span>

              <span class="fdm-move__mid">
                <span class="fdm-move__qty">
                  {{ suggestExtras.moved.qty }} × {{ suggestExtras.moved.item }}
                </span>
                <span class="fdm-move__line">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </span>
              </span>

              <span class="fdm-node fdm-node--to">{{ suggestExtras.to }}</span>
            </div>

            <div class="fdm-highlight fdm-stagger" style="--index: 1">
              <span class="fdm-highlight__name">{{ suggestExtras.highlight.item }}</span>
              <span class="fdm-highlight__counts">
                <span class="fdm-highlight__old">{{ suggestExtras.highlight.baseLabel }}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <span class="fdm-highlight__new">{{ suggestExtras.highlight.finalLabel }}</span>
                <span class="fdm-highlight__diff">
                  {{ suggestExtras.highlight.badge }}
                </span>
              </span>
            </div>
          </article>

          <!-- 05 PASSES COMPLEX REQUESTS TO STAFF -->
          <article class="fdm-card fdm-handoff" data-fdm-reveal style="--delay: 100ms">
            <div class="fdm-card__head">
              <div>
                <h3>{{ staffEscalation.title }}</h3>
                <p>{{ staffEscalation.text }}</p>
              </div>
              <span class="fdm-pill">
                <span class="fdm-dot fdm-dot--dark"></span>
                {{ staffEscalation.pill }}
              </span>
            </div>

            <div class="fdm-stock-list">
              <div
                v-for="(item, index) in staffEscalation.items"
                :key="item.name"
                class="fdm-stock fdm-stagger"
                :class="escalationState(item)"
                :style="{ '--index': index }"
              >
                <div class="fdm-stock__top">
                  <span class="fdm-stock__name">{{ item.name }}</span>
                  <span class="fdm-stock__badge">{{ item.badge }}</span>
                </div>

                <div class="fdm-stock__bar" aria-hidden="true">
                  <span class="fdm-stock__fill" :style="{ '--level': item.level + '%' }"></span>
                  <span class="fdm-stock__min" :style="{ left: item.threshold + '%' }"></span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>