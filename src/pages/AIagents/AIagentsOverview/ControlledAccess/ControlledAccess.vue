<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { controlledAccessData } from './ControlledAccessData.js'
import './ControlledAccess.css'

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
      threshold: 0.12
    }
  )

  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    ref="root"
    class="cta-sec"
    :class="{ 'cta-sec--visible': visible }"
    aria-labelledby="controlled-access-heading"
  >
    <div class="cta-sec__shell">
      <div class="cta-sec__grid">
        <!-- Left Side: Rounded Dark Blue Security & Verification Card -->
        <div class="cta-sec__visual cta-reveal">
          <div class="cta-sec__visual-top">
            <span class="cta-sec__visual-pill">
              <span class="cta-sec__visual-dot" aria-hidden="true"></span>
              <span>{{ controlledAccessData.visualCard.headerBadge }}</span>
            </span>
            <span class="cta-sec__visual-status">
              {{ controlledAccessData.visualCard.statusText }}
            </span>
          </div>

          <div class="cta-sec__checks">
            <div
              v-for="item in controlledAccessData.visualCard.checks"
              :key="item.label"
              class="cta-sec__check-card"
            >
              <div class="cta-sec__check-meta">
                <span class="cta-sec__check-label">{{ item.label }}</span>
                <span class="cta-sec__check-value">{{ item.value }}</span>
              </div>

              <span class="cta-sec__check-badge">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{{ item.state }}</span>
              </span>
            </div>
          </div>

          <div class="cta-sec__visual-foot">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.9"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            <span>{{ controlledAccessData.visualCard.footerNote }}</span>
          </div>
        </div>

        <!-- Right Side: Safe by Design Copy, Two Pillars & Pill CTA -->
        <div class="cta-sec__content cta-reveal">
          <span class="cta-sec__eyebrow">
            {{ controlledAccessData.eyebrow }}
          </span>

          <h2 id="controlled-access-heading">
            {{ controlledAccessData.title }}
          </h2>

          <p class="cta-sec__desc">
            {{ controlledAccessData.description }}
          </p>

          <div class="cta-sec__pillars">
            <article
              v-for="pillar in controlledAccessData.pillars"
              :key="pillar.id"
              class="cta-sec__pillar"
            >
              <div class="cta-sec__pillar-icon" aria-hidden="true">
                <!-- Shield icon -->
                <svg
                  v-if="pillar.icon === 'shield'"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>

                <!-- User-check icon -->
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <polyline points="16 11 18 13 22 9" />
                </svg>
              </div>

              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.description }}</p>
            </article>
          </div>

          <a
            :href="controlledAccessData.ctaHref"
            class="cta-sec__btn"
          >
            {{ controlledAccessData.ctaText }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>