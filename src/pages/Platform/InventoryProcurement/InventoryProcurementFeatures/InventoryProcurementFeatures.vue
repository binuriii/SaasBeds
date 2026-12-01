<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import {
  featuresHeading,
  workflow,
  products,
  suppliers,
  transfers,
  alerts
} from './InventoryProcurementFeaturesData.js'

import './InventoryProcurementFeatures.css'

const root = ref(null)

const stockState = (item) => {
  if (item.level <= item.min * 0.6) return 'is-critical'
  if (item.level <= item.min * 1.2) return 'is-low'
  return 'is-ok'
}

const stockLabel = (item) => {
  if (item.level <= item.min * 0.6) return 'Reorder now'
  if (item.level <= item.min * 1.2) return 'Running low'
  return 'In stock'
}

let observer = null

onMounted(() => {
  if (!root.value) return

  const elements = root.value.querySelectorAll('[data-ipf-reveal]')

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'))
    return
  }

  root.value.classList.add('ipf--animated')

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
  <section class="ipf-section section" aria-labelledby="ipf-title">
    <div class="container">
      <div ref="root" class="ipf">

        <header class="ipf__heading" data-ipf-reveal>
          <h2 id="ipf-title">{{ featuresHeading.title }}</h2>
          <p class="lead">{{ featuresHeading.description }}</p>
        </header>

        <div class="ipf__grid">

          <!-- 01 WORKFLOW -->
          <article class="ipf-card ipf-workflow" data-ipf-reveal style="--delay: 0ms">
            <div class="ipf-card__head">
              <div>
                <h3>{{ workflow.title }}</h3>
                <p>{{ workflow.text }}</p>
              </div>
              <span class="ipf-pill ipf-pill--glass">
                <span class="ipf-dot"></span>
                {{ workflow.pill }}
              </span>
            </div>

            <ol class="ipf-timeline">
              <li
                v-for="(step, index) in workflow.steps"
                :key="step.label"
                class="ipf-timeline__item ipf-stagger"
                :class="{ 'is-open': step.status === 'Open' }"
                :style="{ '--index': index }"
              >
                <span class="ipf-timeline__node">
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

                <span class="ipf-timeline__body">
                  <span class="ipf-timeline__label">{{ step.label }}</span>
                  <span class="ipf-timeline__meta">{{ step.who }} · {{ step.time }}</span>
                </span>

                <span class="ipf-timeline__status">{{ step.status }}</span>
              </li>
            </ol>
          </article>

          <!-- 02 PRODUCTS -->
          <article class="ipf-card ipf-products" data-ipf-reveal style="--delay: 100ms">
            <div class="ipf-card__head">
              <div>
                <h3>{{ products.title }}</h3>
                <p>{{ products.text }}</p>
              </div>
              <span class="ipf-pill">{{ products.pill }}</span>
            </div>

            <div class="ipf-chipgroup">
              <span class="ipf-chipgroup__label">Brand</span>
              <span
                v-for="(brand, index) in products.brands"
                :key="brand"
                class="ipf-chip ipf-chip--brand ipf-stagger"
                :style="{ '--index': index }"
              >{{ brand }}</span>
            </div>

            <div class="ipf-chipgroup">
              <span class="ipf-chipgroup__label">Category</span>
              <span
                v-for="(cat, index) in products.categories"
                :key="cat"
                class="ipf-chip ipf-chip--cat ipf-stagger"
                :style="{ '--index': index + 2 }"
              >{{ cat }}</span>
            </div>

            <div class="ipf-items">
              <div
                v-for="(item, index) in products.items"
                :key="item.name"
                class="ipf-item ipf-stagger"
                :style="{ '--index': index + 4 }"
              >
                <span class="ipf-item__name">{{ item.name }}</span>
                <span class="ipf-item__tags">
                  <span class="ipf-tag">{{ item.brand }}</span>
                  <span class="ipf-tag ipf-tag--alt">{{ item.category }}</span>
                </span>
              </div>
            </div>
          </article>

          <!-- 03 SUPPLIERS -->
          <article class="ipf-card ipf-suppliers" data-ipf-reveal style="--delay: 150ms">
            <div class="ipf-card__head">
              <div>
                <h3>{{ suppliers.title }}</h3>
                <p>{{ suppliers.text }}</p>
              </div>
              <span class="ipf-pill">{{ suppliers.pill }}</span>
            </div>

            <div class="ipf-supplier-list">
              <div
                v-for="(s, index) in suppliers.items"
                :key="s.name"
                class="ipf-supplier ipf-stagger"
                :style="{ '--index': index }"
              >
                <span class="ipf-supplier__avatar" :class="`ipf-supplier__avatar--${index}`">
                  {{ s.name.charAt(0) }}
                </span>

                <span class="ipf-supplier__body">
                  <span class="ipf-supplier__name">{{ s.name }}</span>
                  <span class="ipf-supplier__meta">{{ s.orders }} orders</span>
                </span>

                <span class="ipf-spark" aria-hidden="true">
                  <span
                    v-for="(h, i) in s.history"
                    :key="i"
                    :style="{ '--h': h + '%', '--i': i }"
                  ></span>
                </span>
              </div>
            </div>
          </article>

          <!-- 04 TRANSFERS -->
          <article class="ipf-card ipf-transfers" data-ipf-reveal style="--delay: 0ms">
            <div class="ipf-card__head">
              <div>
                <h3>{{ transfers.title }}</h3>
                <p>{{ transfers.text }}</p>
              </div>
              <span class="ipf-pill">{{ transfers.pill }}</span>
            </div>

            <div class="ipf-move ipf-stagger" style="--index: 0">
              <span class="ipf-store">{{ transfers.from }}</span>

              <span class="ipf-move__mid">
                <span class="ipf-move__qty">
                  {{ transfers.moved.qty }} × {{ transfers.moved.item }}
                </span>
                <span class="ipf-move__line">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M4 12h16M14 6l6 6-6 6" />
                  </svg>
                </span>
              </span>

              <span class="ipf-store ipf-store--to">{{ transfers.to }}</span>
            </div>

            <div class="ipf-adjust ipf-stagger" style="--index: 1">
              <span class="ipf-adjust__name">{{ transfers.adjustment.item }}</span>
              <span class="ipf-adjust__counts">
                <span class="ipf-adjust__old">{{ transfers.adjustment.system }}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
                <span class="ipf-adjust__new">{{ transfers.adjustment.counted }}</span>
                <span class="ipf-adjust__diff">
                  {{ transfers.adjustment.counted - transfers.adjustment.system }}
                </span>
              </span>
            </div>
          </article>

          <!-- 05 ALERTS -->
          <article class="ipf-card ipf-alerts" data-ipf-reveal style="--delay: 100ms">
            <div class="ipf-card__head">
              <div>
                <h3>{{ alerts.title }}</h3>
                <p>{{ alerts.text }}</p>
              </div>
              <span class="ipf-pill">
                <span class="ipf-dot ipf-dot--dark"></span>
                {{ alerts.pill }}
              </span>
            </div>

            <div class="ipf-stock-list">
              <div
                v-for="(item, index) in alerts.items"
                :key="item.name"
                class="ipf-stock ipf-stagger"
                :class="stockState(item)"
                :style="{ '--index': index }"
              >
                <div class="ipf-stock__top">
                  <span class="ipf-stock__name">{{ item.name }}</span>
                  <span class="ipf-stock__badge">{{ stockLabel(item) }}</span>
                </div>

                <div class="ipf-stock__bar" aria-hidden="true">
                  <span class="ipf-stock__fill" :style="{ '--level': item.level + '%' }"></span>
                  <span class="ipf-stock__min" :style="{ left: item.min + '%' }"></span>
                </div>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>
</template>