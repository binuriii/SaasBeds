<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  heading,
  setupImportBlock,
  trainingBlock,
  materialsBlock,
  localSupportBlock,
  summaryBlock
} from './OnboardingIncludedData.js'
import './OnboardingIncluded.css'

const root = ref(null)
let observer = null

const rowIcons = [
  'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12',
  'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z',
  'M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5',
  'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z'
]

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-obinc-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('obinc--animated')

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
  <section class="obinc-section section" aria-labelledby="obinc-title">
    <div class="container">
      <div ref="root" class="obinc">

        <!-- SECTION HEADING -->
        <header class="obinc__heading" data-obinc-reveal>
          <h2 id="obinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="obinc__grid">

          <!-- 01 SETUP AND DATA IMPORT (DARK) -->
          <article
            class="obinc-card obinc-setup"
            data-obinc-reveal
            style="--delay: 0ms"
          >
            <div class="obinc-card__head">
              <div>
                <h3>{{ setupImportBlock.title }}</h3>
                <p>{{ setupImportBlock.description }}</p>
              </div>
            </div>

            <div class="obinc-setup__controls">
              <div class="obinc-seg">
                <span
                  v-for="(mode, index) in setupImportBlock.modes"
                  :key="mode"
                  class="obinc-seg__item obinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                >{{ mode }}</span>
              </div>

              <div class="obinc-seg obinc-seg--small">
                <span
                  v-for="(currency, index) in setupImportBlock.currencies"
                  :key="currency"
                  class="obinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                >{{ currency }}</span>
              </div>
            </div>

            <div class="obinc-rates" role="table" aria-label="Onboarding setup and data import checklist">
              <div class="obinc-rates__row obinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in setupImportBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                >{{ plan.short }}</span>
              </div>

              <div
                v-for="(row, index) in setupImportBlock.rows"
                :key="row.label"
                class="obinc-rates__row obinc-stagger"
                :style="{ '--index': index }"
                role="row"
              >
                <strong role="rowheader">{{ row.label }}</strong>
                <span
                  v-for="(value, i) in row.values"
                  :key="i"
                  role="cell"
                >{{ value }}</span>
              </div>
            </div>
          </article>

          <!-- 02 STAFF TRAINING ON SITE OR ONLINE -->
          <article
            class="obinc-card obinc-training"
            data-obinc-reveal
            style="--delay: 100ms"
          >
            <div class="obinc-card__head">
              <div>
                <h3>{{ trainingBlock.title }}</h3>
                <p>{{ trainingBlock.description }}</p>
              </div>

              <ul class="obinc-chips">
                <li v-for="chip in trainingBlock.chips" :key="chip" class="obinc-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="obinc-bundle obinc-stagger" :style="{ '--index': 0 }">
              <span class="obinc-bundle__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
                </svg>
              </span>
              <div>
                <strong>{{ trainingBlock.bundle.name }}</strong>
                <small>{{ trainingBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="obinc-prices">
              <div
                v-for="(price, index) in trainingBlock.prices"
                :key="price.label"
                class="obinc-price obinc-stagger"
                :class="`obinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 FREE SUPPORT & TRAINING MATERIALS -->
          <article
            class="obinc-card obinc-materials"
            data-obinc-reveal
            style="--delay: 0ms"
          >
            <div class="obinc-materials__body">
              <h3>{{ materialsBlock.title }}</h3>
              <p>{{ materialsBlock.description }}</p>

              <div class="obinc-materials__rows">
                <div
                  v-for="(row, index) in materialsBlock.rows"
                  :key="row.label"
                  class="obinc-materials__row obinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="obinc-pill obinc-pill--dark">{{ materialsBlock.note }}</span>
            </div>
          </article>

          <!-- 04 LOCAL SUPPORT ON 0112 000 562 -->
          <article
            class="obinc-card obinc-support"
            data-obinc-reveal
            style="--delay: 100ms"
          >
            <div class="obinc-support__head">
              <div>
                <h3>{{ localSupportBlock.title }}</h3>
                <p>{{ localSupportBlock.description }}</p>
              </div>
            </div>

            <span class="obinc-pill obinc-support__room">{{ localSupportBlock.tag }}</span>

            <div class="obinc-support__list">
              <div
                v-for="(item, index) in localSupportBlock.items"
                :key="item.name"
                class="obinc-support__item obinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="obinc-card obinc-summary"
            data-obinc-reveal
            style="--delay: 100ms"
          >
            <div class="obinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="obinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="obinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="obinc-summary__row obinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="obinc-summary__index">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span
                  class="obinc-summary__icon"
                  :class="`obinc-summary__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="obinc-summary__name">{{ row.name }}</span>

                <span class="obinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="obinc-summary__footer">
              <span class="obinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>