<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  heading,
  switcherBlock,
  frontDeskRatesBlock,
  procurementBlock,
  hrmBlock,
  summaryBlock
} from './MultiPropertyIncludedData.js'
import './MultiPropertyIncluded.css'

const root = ref(null)
let observer = null

const rowIcons = [
  'M8 7h12m0 0-4-4m4 4-4 4m0 6H4m0 0 4 4m-4-4 4-4',
  'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
  'M3 4h18v17H3zM8 2v4M16 2v4M3 10h18',
  'M3 3v18h18M9 17V9m4 8V5m4 12v-6',
  'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4',
  'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'
]

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-mpinc-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('mpinc--animated')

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
  <section class="mpinc-section section" aria-labelledby="mpinc-title">
    <div class="container">
      <div ref="root" class="mpinc">

        <!-- SECTION HEADING -->
        <header class="mpinc__heading" data-mpinc-reveal>
          <h2 id="mpinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="mpinc__grid">

          <!-- 01 PROPERTY SWITCHER & SUPER ADMIN (DARK) -->
          <article
            class="mpinc-card mpinc-switcher"
            data-mpinc-reveal
            style="--delay: 0ms"
          >
            <div class="mpinc-card__head">
              <div>
                <h3>{{ switcherBlock.title }}</h3>
                <p>{{ switcherBlock.description }}</p>
              </div>
            </div>

            <div class="mpinc-switcher__controls">
              <div class="mpinc-seg">
                <span
                  v-for="(mode, index) in switcherBlock.modes"
                  :key="mode"
                  class="mpinc-seg__item mpinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                >{{ mode }}</span>
              </div>

              <div class="mpinc-seg mpinc-seg--small">
                <span
                  v-for="(currency, index) in switcherBlock.currencies"
                  :key="currency"
                  class="mpinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                >{{ currency }}</span>
              </div>
            </div>

            <div class="mpinc-rates" role="table" aria-label="Sample multi-property portfolio table">
              <div class="mpinc-rates__row mpinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in switcherBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                >{{ plan.short }}</span>
              </div>

              <div
                v-for="(row, index) in switcherBlock.rows"
                :key="row.label"
                class="mpinc-rates__row mpinc-stagger"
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

          <!-- 02 PER-PROPERTY FRONT DESK AND RATES -->
          <article
            class="mpinc-card mpinc-fdr"
            data-mpinc-reveal
            style="--delay: 100ms"
          >
            <div class="mpinc-card__head">
              <div>
                <h3>{{ frontDeskRatesBlock.title }}</h3>
                <p>{{ frontDeskRatesBlock.description }}</p>
              </div>

              <ul class="mpinc-chips">
                <li v-for="chip in frontDeskRatesBlock.chips" :key="chip" class="mpinc-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="mpinc-bundle mpinc-stagger" :style="{ '--index': 0 }">
              <span class="mpinc-bundle__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10" />
                </svg>
              </span>
              <div>
                <strong>{{ frontDeskRatesBlock.bundle.name }}</strong>
                <small>{{ frontDeskRatesBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="mpinc-prices">
              <div
                v-for="(price, index) in frontDeskRatesBlock.prices"
                :key="price.label"
                class="mpinc-price mpinc-stagger"
                :class="`mpinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 PROCUREMENT WITH APPROVALS -->
          <article
            class="mpinc-card mpinc-proc"
            data-mpinc-reveal
            style="--delay: 0ms"
          >
            <div class="mpinc-proc__body">
              <h3>{{ procurementBlock.title }}</h3>
              <p>{{ procurementBlock.description }}</p>

              <div class="mpinc-proc__rows">
                <div
                  v-for="(row, index) in procurementBlock.rows"
                  :key="row.label"
                  class="mpinc-proc__row mpinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="mpinc-pill mpinc-pill--dark">{{ procurementBlock.note }}</span>
            </div>
          </article>

          <!-- 04 HRM ACROSS DEPARTMENTS -->
          <article
            class="mpinc-card mpinc-hrm"
            data-mpinc-reveal
            style="--delay: 100ms"
          >
            <div class="mpinc-hrm__head">
              <div>
                <h3>{{ hrmBlock.title }}</h3>
                <p>{{ hrmBlock.description }}</p>
              </div>
            </div>

            <span class="mpinc-pill mpinc-hrm__room">{{ hrmBlock.tag }}</span>

            <div class="mpinc-hrm__list">
              <div
                v-for="(item, index) in hrmBlock.items"
                :key="item.name"
                class="mpinc-hrm__item mpinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST (ALL 6 ITEMS) -->
          <article
            class="mpinc-card mpinc-summary"
            data-mpinc-reveal
            style="--delay: 100ms"
          >
            <div class="mpinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="mpinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="mpinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="mpinc-summary__row mpinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="mpinc-summary__index">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span
                  class="mpinc-summary__icon"
                  :class="`mpinc-summary__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="mpinc-summary__name">{{ row.name }}</span>

                <span class="mpinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="mpinc-summary__footer">
              <span class="mpinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>