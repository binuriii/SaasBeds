<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  heading,
  pricing,
  packages,
  extras,
  websiteExtras,
  builtIn
} from './RateManagerFeatures.js'

import './RateManagerFeatures.css'

const root = ref(null)

let observer = null

/* Simple line icons for the "built into your website" rows */
const rowIcons = [
  'M20 12l-8 8-9-9V3h8l9 9ZM7.5 7.5h.01',

  'M3 18v-8M21 18v-8M3 15h18M5 15V7h14v8',

  'M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8',

  'M4 7h16l-1.5 12h-13L4 7ZM9 7V5a3 3 0 0 1 6 0v2'
]

/* =========================================
   SCROLL ANIMATION
========================================= */

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-rmf-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('rmf--animated')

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
  <section class="rmf-section section" aria-labelledby="rmf-title">
    <div class="container">
      <div ref="root" class="rmf">

        <!-- SECTION HEADING -->
        <header class="rmf__heading" data-rmf-reveal>
          <h2 id="rmf-title">{{ heading.title }}</h2>
          <p class="lead">{{ heading.description }}</p>
        </header>

        <div class="rmf__grid">

          <!-- 01 SEASONAL PRICING (dark) -->
          <article
            class="rmf-card rmf-pricing"
            data-rmf-reveal
            style="--delay: 0ms"
          >
            <div class="rmf-card__head">
              <div>
                <h3>{{ pricing.title }}</h3>
                <p>{{ pricing.description }}</p>
              </div>
            </div>

            <div class="rmf-pricing__controls">
              <div class="rmf-seg">
                <span
                  v-for="(season, index) in pricing.seasons"
                  :key="season"
                  class="rmf-seg__item rmf-stagger"
                  :class="{ 'is-active': index === 1 }"
                  :style="{ '--index': index }"
                >{{ season }}</span>
              </div>

              <div class="rmf-seg rmf-seg--small">
                <span
                  v-for="(currency, index) in pricing.currencies"
                  :key="currency"
                  class="rmf-seg__item"
                  :class="{ 'is-active': index === 0 }"
                >{{ currency }}</span>
              </div>
            </div>

            <div class="rmf-rates" role="table" aria-label="Sample seasonal rates">
              <div class="rmf-rates__row rmf-rates__row--head" role="row">
                <span role="columnheader"></span>
                <span
                  v-for="plan in pricing.plans"
                  :key="plan.short"
                  role="columnheader"
                  :title="plan.label"
                >{{ plan.short }}</span>
              </div>

              <div
                v-for="(row, index) in pricing.rows"
                :key="row.label"
                class="rmf-rates__row rmf-stagger"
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
            class="rmf-card rmf-packages"
            data-rmf-reveal
            style="--delay: 100ms"
          >
            <div class="rmf-card__head">
              <div>
                <h3>{{ packages.title }}</h3>
                <p>{{ packages.description }}</p>
              </div>

              <ul class="rmf-chips">
                <li v-for="chip in packages.chips" :key="chip" class="rmf-pill">
                  {{ chip }}
                </li>
              </ul>
            </div>

            <div class="rmf-bundle rmf-stagger" :style="{ '--index': 0 }">
              <span class="rmf-bundle__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 8h18v13H3zM12 8v13M3 12h18M12 8C2 8 5-2 12 8M12 8C22 8 19-2 12 8" />
                </svg>
              </span>
              <div>
                <strong>{{ packages.bundle.name }}</strong>
                <small>{{ packages.bundle.includes }}</small>
              </div>
            </div>

            <div class="rmf-prices">
              <div
                v-for="(price, index) in packages.prices"
                :key="price.label"
                class="rmf-price rmf-stagger"
                :class="`rmf-tone--${price.tone}`"
                :style="{ '--index': index + 1 }"
              >
                <small>{{ price.label }}</small>
                <strong>{{ price.value }}</strong>
              </div>
            </div>
          </article>

          <!-- 03 EXTRAS AND CHILDREN -->
          <article
            class="rmf-card rmf-extras"
            data-rmf-reveal
            style="--delay: 0ms"
          >

            <div class="rmf-extras__body">
              <h3>{{ extras.title }}</h3>
              <p>{{ extras.description }}</p>

              <div class="rmf-extras__rows">
                <div
                  v-for="(row, index) in extras.rows"
                  :key="row.label"
                  class="rmf-extras__row rmf-stagger"
                  :style="{ '--index': index }"
                >
                  <span>{{ row.label }}</span>
                  <strong>{{ row.value }}</strong>
                </div>
              </div>

              <span class="rmf-pill rmf-pill--dark">{{ extras.note }}</span>
            </div>
          </article>

          <!-- 04 WEBSITE EXTRAS -->
          <article
            class="rmf-card rmf-website"
            data-rmf-reveal
            style="--delay: 100ms"
          >
            <div class="rmf-website__head">
              <div>
                <h3>{{ websiteExtras.title }}</h3>
                <p>{{ websiteExtras.description }}</p>
              </div>
            </div>

            <span class="rmf-pill rmf-website__room">{{ websiteExtras.room }}</span>

            <div class="rmf-website__list">
              <div
                v-for="(item, index) in websiteExtras.items"
                :key="item.name"
                class="rmf-website__item rmf-stagger"
                :style="{ '--index': index }"
              >
                <span>{{ item.name }}</span>
                <strong>{{ item.price }}</strong>
              </div>
            </div>
          </article>

          <!-- 05 BUILT INTO YOUR WEBSITE -->
          <article
            class="rmf-card rmf-builtin"
            data-rmf-reveal
            style="--delay: 100ms"
          >
            <div class="rmf-card__head">
              <div>
                <h3>{{ builtIn.title }}</h3>
                <p>{{ builtIn.description }}</p>
              </div>

              <span class="rmf-pill">{{ builtIn.badge }}</span>
            </div>

            <div class="rmf-builtin__list">
              <div
                v-for="(row, index) in builtIn.rows"
                :key="row.name"
                class="rmf-builtin__row rmf-stagger"
                :style="{ '--index': index }"
              >
                <span class="rmf-builtin__index">
                  {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span
                  class="rmf-builtin__icon"
                  :class="`rmf-builtin__icon--${index}`"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path :d="rowIcons[index]" />
                  </svg>
                </span>

                <span class="rmf-builtin__name">{{ row.name }}</span>

                <span class="rmf-builtin__status">{{ row.status }}</span>
              </div>
            </div>

            <p class="rmf-builtin__footer">
              <span class="rmf-dot" aria-hidden="true"></span>
              {{ builtIn.footer }}
            </p>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>