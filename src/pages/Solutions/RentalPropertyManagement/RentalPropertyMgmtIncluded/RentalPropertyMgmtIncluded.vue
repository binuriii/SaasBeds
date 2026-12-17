<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  heading,
  portfolioBlock,
  distributionBlock,
  housekeepingBlock,
  reportsHrmBlock,
  summaryBlock
} from './RentalPropertyMgmtIncludedData.js'
import './RentalPropertyMgmtIncluded.css'

const root = ref(null)
let observer = null

const rowIcons = [
  'M8 7h12m0 0-4-4m4 4-4 4m0 6H4m0 0 4 4m-4-4 4-4',
  'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
  'M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5',
  'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2ZM2 12h20',
  'M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 12l2 2 4-4',
  'M3 3v18h18M9 17V9m4 8V5m4 12v-6'
]

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-rpminc-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('rpminc--animated')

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
  <section class="rpminc-section section" aria-labelledby="rpminc-title">
    <div class="container">
      <div ref="root" class="rpminc">

        <!-- SECTION HEADING -->
        <header class="rpminc__heading" data-rpminc-reveal>
          <h2 id="rpminc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="rpminc__grid">

          <!-- 01 PROPERTY SWITCHER & SUPER ADMIN (DARK) -->
          <article
            class="rpminc-card rpminc-portfolio"
            data-rpminc-reveal
            style="--delay: 0ms"
          >
            <div class="rpminc-card__head">
              <div>
                <h3>{{ portfolioBlock.title }}</h3>
                <p>{{ portfolioBlock.description }}</p>
              </div>
            </div>

            <div class="rpminc-portfolio__controls">
              <div class="rpminc-seg">
                <span
                  v-for="(mode, index) in portfolioBlock.modes"
                  :key="mode"
                  class="rpminc-seg__item rpminc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                >{{ mode }}</span>
              </div>

              <div class="rpminc-seg rpminc-seg--small">
                <span
                  v-for="(currency, index) in portfolioBlock.currencies"
                  :key="currency"
                  class="rpminc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                >{{ currency }}</span>
              </div>
            </div>

            <div class="rpminc-rates" role="table" aria-label="Sample rental portfolio properties">
              <div class="rpminc-rates__row rpminc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in portfolioBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                >{{ plan.short }}</span>
              </div>

              <div
                v-for="(row, index) in portfolioBlock.rows"
                :key="row.label"
                class="rpminc-rates__row rpminc-stagger"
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

          <!-- 02 CHANNEL MANAGER & BOOKING ENGINE -->
          <article
            class="rpminc-card rpminc-dist"
            data-rpminc-reveal
            style="--delay: 100ms"
          >
            <div class="rpminc-card__head">
              <div>
                <h3>{{ distributionBlock.title }}</h3>
                <p>{{ distributionBlock.description }}</p>
              </div>

              <ul class="rpminc-chips">
                <li v-for="chip in distributionBlock.chips" :key="chip" class="rpminc-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="rpminc-bundle rpminc-stagger" :style="{ '--index': 0 }">
              <span class="rpminc-bundle__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5" />
                </svg>
              </span>
              <div>
                <strong>{{ distributionBlock.bundle.name }}</strong>
                <small>{{ distributionBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="rpminc-prices">
              <div
                v-for="(price, index) in distributionBlock.prices"
                :key="price.label"
                class="rpminc-price rpminc-stagger"
                :class="`rpminc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 HOUSEKEEPING -->
          <article
            class="rpminc-card rpminc-hk"
            data-rpminc-reveal
            style="--delay: 0ms"
          >
            <div class="rpminc-hk__body">
              <h3>{{ housekeepingBlock.title }}</h3>
              <p>{{ housekeepingBlock.description }}</p>

              <div class="rpminc-hk__rows">
                <div
                  v-for="(row, index) in housekeepingBlock.rows"
                  :key="row.label"
                  class="rpminc-hk__row rpminc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="rpminc-pill rpminc-pill--dark">{{ housekeepingBlock.note }}</span>
            </div>
          </article>

          <!-- 04 REPORTS & HRM -->
          <article
            class="rpminc-card rpminc-reports"
            data-rpminc-reveal
            style="--delay: 100ms"
          >
            <div class="rpminc-reports__head">
              <div>
                <h3>{{ reportsHrmBlock.title }}</h3>
                <p>{{ reportsHrmBlock.description }}</p>
              </div>
            </div>

            <span class="rpminc-pill rpminc-reports__room">{{ reportsHrmBlock.tag }}</span>

            <div class="rpminc-reports__list">
              <div
                v-for="(item, index) in reportsHrmBlock.items"
                :key="item.name"
                class="rpminc-reports__item rpminc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="rpminc-card rpminc-summary"
            data-rpminc-reveal
            style="--delay: 100ms"
          >
            <div class="rpminc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="rpminc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="rpminc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="rpminc-summary__row rpminc-stagger"
                :style="{ '--index': index }"
              >
                <span class="rpminc-summary__index">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span
                  class="rpminc-summary__icon"
                  :class="`rpminc-summary__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="rpminc-summary__name">{{ row.name }}</span>

                <span class="rpminc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="rpminc-summary__footer">
              <span class="rpminc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>