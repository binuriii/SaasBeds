<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  heading,
  coreThreeBlock,
  separateRatesBlock,
  opsExplainedBlock,
  setupQuestionsBlock,
  summaryBlock
} from './FirstHotelPMSIncludedData.js'
import './FirstHotelPMSIncluded.css'

const root = ref(null)
let observer = null

const rowIcons = [
  'M3 4h18v17H3zM8 2v4M16 2v4M3 10h18',
  'M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5',
  'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20',
  'M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82ZM7 7h.01',
  'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4',
  'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-6v.01M12 8a2 2 0 0 1 1.7 3c-.6.8-1.7 1.2-1.7 2',
  'M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3'
]

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-fpinc-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('fpinc--animated')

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
  <section class="fpinc-section section" aria-labelledby="fpinc-title">
    <div class="container">
      <div ref="root" class="fpinc">

        <!-- SECTION HEADING -->
        <header class="fpinc__heading" data-fpinc-reveal>
          <h2 id="fpinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="fpinc__grid">

          <!-- 01 CORE THREE SYSTEMS (DARK) -->
          <article
            class="fpinc-card fpinc-core"
            data-fpinc-reveal
            style="--delay: 0ms"
          >
            <div class="fpinc-card__head">
              <div>
                <h3>{{ coreThreeBlock.title }}</h3>
                <p>{{ coreThreeBlock.description }}</p>
              </div>
            </div>

            <div class="fpinc-core__controls">
              <div class="fpinc-seg">
                <span
                  v-for="(mode, index) in coreThreeBlock.modes"
                  :key="mode"
                  class="fpinc-seg__item fpinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                >{{ mode }}</span>
              </div>

              <div class="fpinc-seg fpinc-seg--small">
                <span
                  v-for="(currency, index) in coreThreeBlock.currencies"
                  :key="currency"
                  class="fpinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                >{{ currency }}</span>
              </div>
            </div>

            <div class="fpinc-rates" role="table" aria-label="PMS, channel manager and booking engine roles">
              <div class="fpinc-rates__row fpinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in coreThreeBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                >{{ plan.short }}</span>
              </div>

              <div
                v-for="(row, index) in coreThreeBlock.rows"
                :key="row.label"
                class="fpinc-rates__row fpinc-stagger"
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

          <!-- 02 SEPARATE DIRECT & OTA RATES -->
          <article
            class="fpinc-card fpinc-ratescard"
            data-fpinc-reveal
            style="--delay: 100ms"
          >
            <div class="fpinc-card__head">
              <div>
                <h3>{{ separateRatesBlock.title }}</h3>
                <p>{{ separateRatesBlock.description }}</p>
              </div>

              <ul class="fpinc-chips">
                <li v-for="chip in separateRatesBlock.chips" :key="chip" class="fpinc-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="fpinc-bundle fpinc-stagger" :style="{ '--index': 0 }">
              <span class="fpinc-bundle__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82ZM7 7h.01" />
                </svg>
              </span>
              <div>
                <strong>{{ separateRatesBlock.bundle.name }}</strong>
                <small>{{ separateRatesBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="fpinc-prices">
              <div
                v-for="(price, index) in separateRatesBlock.prices"
                :key="price.label"
                class="fpinc-price fpinc-stagger"
                :class="`fpinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 HOUSEKEEPING & NIGHT AUDIT EXPLAINED -->
          <article
            class="fpinc-card fpinc-ops"
            data-fpinc-reveal
            style="--delay: 0ms"
          >
            <div class="fpinc-ops__body">
              <h3>{{ opsExplainedBlock.title }}</h3>
              <p>{{ opsExplainedBlock.description }}</p>

              <div class="fpinc-ops__rows">
                <div
                  v-for="(row, index) in opsExplainedBlock.rows"
                  :key="row.label"
                  class="fpinc-ops__row fpinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="fpinc-pill fpinc-pill--dark">{{ opsExplainedBlock.note }}</span>
            </div>
          </article>

          <!-- 04 QUESTIONS & SETUP -->
          <article
            class="fpinc-card fpinc-setup"
            data-fpinc-reveal
            style="--delay: 100ms"
          >
            <div class="fpinc-setup__head">
              <div>
                <h3>{{ setupQuestionsBlock.title }}</h3>
                <p>{{ setupQuestionsBlock.description }}</p>
              </div>
            </div>

            <span class="fpinc-pill fpinc-setup__room">{{ setupQuestionsBlock.tag }}</span>

            <div class="fpinc-setup__list">
              <div
                v-for="(item, index) in setupQuestionsBlock.items"
                :key="item.name"
                class="fpinc-setup__item fpinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST (ALL 7 GUIDE SECTIONS) -->
          <article
            class="fpinc-card fpinc-summary"
            data-fpinc-reveal
            style="--delay: 100ms"
          >
            <div class="fpinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="fpinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="fpinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="fpinc-summary__row fpinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="fpinc-summary__index">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span
                  class="fpinc-summary__icon"
                  :class="`fpinc-summary__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="fpinc-summary__name">{{ row.name }}</span>

                <span class="fpinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="fpinc-summary__footer">
              <span class="fpinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>