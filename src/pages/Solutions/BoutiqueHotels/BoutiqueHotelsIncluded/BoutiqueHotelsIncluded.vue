<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import {
  heading,
  websiteBlock,
  packagesBlock,
  guestsBlock,
  pmsChannelsBlock,
  summaryBlock
} from './BoutiqueHotelsIncludedData.js'
import './BoutiqueHotelsIncluded.css'

const root = ref(null)
let observer = null

const rowIcons = [
  'M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01',
  'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 0c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10m0-20c-2.5 2.7-4 6.2-4 10s1.5 7.3 4 10M2 12h20',
  'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  'M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8',
  'M4 12a8 8 0 0 1 14-5.3L21 9M20 12a8 8 0 0 1-14 5.3L3 15M21 4v5h-5M3 20v-5h5'
]

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-bhinc-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('bhinc--animated')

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
  <section class="bhinc-section section" aria-labelledby="bhinc-title">
    <div class="container">
      <div ref="root" class="bhinc">

        <!-- SECTION HEADING -->
        <header class="bhinc__heading" data-bhinc-reveal>
          <h2 id="bhinc-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="bhinc__grid">

          <!-- 01 FREE THEMED WEBSITE & BOOKING ENGINE (DARK) -->
          <article
            class="bhinc-card bhinc-website"
            data-bhinc-reveal
            style="--delay: 0ms"
          >
            <div class="bhinc-card__head">
              <div>
                <h3>{{ websiteBlock.title }}</h3>
                <p>{{ websiteBlock.description }}</p>
              </div>
            </div>

            <div class="bhinc-website__controls">
              <div class="bhinc-seg">
                <span
                  v-for="(mode, index) in websiteBlock.modes"
                  :key="mode"
                  class="bhinc-seg__item bhinc-stagger"
                  :class="{ 'is-active': index === 0 }"
                  :style="{ '--index': index }"
                >{{ mode }}</span>
              </div>

              <div class="bhinc-seg bhinc-seg--small">
                <span
                  v-for="(currency, index) in websiteBlock.currencies"
                  :key="currency"
                  class="bhinc-seg__item"
                  :class="{ 'is-active': index === 0 }"
                >{{ currency }}</span>
              </div>
            </div>

            <div class="bhinc-rates" role="table" aria-label="Sample boutique direct booking rates">
              <div class="bhinc-rates__row bhinc-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in websiteBlock.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                >{{ plan.short }}</span>
              </div>

              <div
                v-for="(row, index) in websiteBlock.rows"
                :key="row.label"
                class="bhinc-rates__row bhinc-stagger"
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

          <!-- 02 PACKAGES AND OFFERS -->
          <article
            class="bhinc-card bhinc-packages"
            data-bhinc-reveal
            style="--delay: 100ms"
          >
            <div class="bhinc-card__head">
              <div>
                <h3>{{ packagesBlock.title }}</h3>
                <p>{{ packagesBlock.description }}</p>
              </div>

              <ul class="bhinc-chips">
                <li v-for="chip in packagesBlock.chips" :key="chip" class="bhinc-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="bhinc-bundle bhinc-stagger" :style="{ '--index': 0 }">
              <span class="bhinc-bundle__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8" />
                </svg>
              </span>
              <div>
                <strong>{{ packagesBlock.bundle.name }}</strong>
                <small>{{ packagesBlock.bundle.includes }}</small>
              </div>
            </div>

            <div class="bhinc-prices">
              <div
                v-for="(price, index) in packagesBlock.prices"
                :key="price.label"
                class="bhinc-price bhinc-stagger"
                :class="`bhinc-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 GUEST PROFILES & REPEAT-GUEST REPORT -->
          <article
            class="bhinc-card bhinc-guests"
            data-bhinc-reveal
            style="--delay: 0ms"
          >
            <div class="bhinc-guests__body">
              <h3>{{ guestsBlock.title }}</h3>
              <p>{{ guestsBlock.description }}</p>

              <div class="bhinc-guests__rows">
                <div
                  v-for="(row, index) in guestsBlock.rows"
                  :key="row.label"
                  class="bhinc-guests__row bhinc-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="bhinc-pill bhinc-pill--dark">{{ guestsBlock.note }}</span>
            </div>
          </article>

          <!-- 04 PMS & CHANNEL MANAGER -->
          <article
            class="bhinc-card bhinc-pms"
            data-bhinc-reveal
            style="--delay: 100ms"
          >
            <div class="bhinc-pms__head">
              <div>
                <h3>{{ pmsChannelsBlock.title }}</h3>
                <p>{{ pmsChannelsBlock.description }}</p>
              </div>
            </div>

            <span class="bhinc-pill bhinc-pms__room">{{ pmsChannelsBlock.tag }}</span>

            <div class="bhinc-pms__list">
              <div
                v-for="(item, index) in pmsChannelsBlock.items"
                :key="item.name"
                class="bhinc-pms__item bhinc-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.status }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 SUMMARY LIST -->
          <article
            class="bhinc-card bhinc-summary"
            data-bhinc-reveal
            style="--delay: 100ms"
          >
            <div class="bhinc-card__head">
              <div>
                <h3>{{ summaryBlock.title }}</h3>
                <p>{{ summaryBlock.description }}</p>
              </div>

              <span class="bhinc-pill">{{ summaryBlock.badge }}</span>
            </div>

            <div class="bhinc-summary__list">
              <div
                v-for="(row, index) in summaryBlock.rows"
                :key="row.name"
                class="bhinc-summary__row bhinc-stagger"
                :style="{ '--index': index }"
              >
                <span class="bhinc-summary__index">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span
                  class="bhinc-summary__icon"
                  :class="`bhinc-summary__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="bhinc-summary__name">{{ row.name }}</span>

                <span class="bhinc-summary__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="bhinc-summary__footer">
              <span class="bhinc-dot" aria-hidden="true"></span>
              {{ summaryBlock.footer }}
            </p>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>