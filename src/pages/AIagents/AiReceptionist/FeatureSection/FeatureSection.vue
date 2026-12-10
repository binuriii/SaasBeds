<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { featureSectionHeader, featureCards } from './FeatureSection.js'
import './FeatureSection.css'

const root = ref(null)
const visible = ref(false)
// Default active card is index 1 (center card) matching the reference layout
const activeId = ref('reservation-drafts')
let observer = null

const setActiveCard = (id) => {
  activeId.value = id
}

const resetActiveCard = () => {
  activeId.value = 'reservation-drafts'
}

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
  <section
    ref="root"
    class="ar-fcards"
    :class="{ 'ar-fcards--visible': visible }"
    aria-labelledby="ai-rec-features-heading"
  >
    <div class="ar-fcards__container">
      <!-- Section Title -->
      <div class="ar-fcards__header arf-reveal">
        <span class="ar-fcards__eyebrow">
          {{ featureSectionHeader.eyebrow }}
        </span>
        <h2 id="ai-rec-features-heading">
          {{ featureSectionHeader.title }}
        </h2>
      </div>

      <!-- 5 Feature Cards Grid -->
      <div
        class="ar-fcards__grid"
        @mouseleave="resetActiveCard"
      >
        <article
          v-for="(card, index) in featureCards"
          :key="card.id"
          class="ar-fcard arf-reveal"
          :class="{ 'is-active': activeId === card.id }"
          :style="{ transitionDelay: `${index * 70}ms` }"
          @mouseenter="setActiveCard(card.id)"
        >
          <!-- Full-card dark blue backdrop for active/hovered card -->
          <div class="ar-fcard__backdrop" aria-hidden="true"></div>

          <!-- Upper Visual Area -->
          <div class="ar-fcard__top">
            <div class="ar-fcard__icon-box" aria-hidden="true">
              <!-- Search / Availability icon -->
              <svg
                v-if="card.icon === 'search'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
                <path d="m8 11 2 2 4-4" />
              </svg>

              <!-- Cursor / Action Draft icon -->
              <svg
                v-else-if="card.icon === 'cursor'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />
                <path d="m13.5 13.5 5 5" />
              </svg>

              <!-- Chart / Business & Ops icon -->
              <svg
                v-else-if="card.icon === 'chart'"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>

              <!-- Shield / Controlled Access icon -->
              <svg
                v-else-if="card.icon === 'shield'"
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

              <!-- Layers / On Every Page icon -->
              <svg
                v-else
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </div>

            <!-- Live Console Preview Widget -->
            <div class="ar-fcard__widget">
              <span class="ar-fcard__widget-badge">
                {{ card.widget.badge }}
              </span>
              <p class="ar-fcard__widget-line1">
                {{ card.widget.line1 }}
              </p>
              <p class="ar-fcard__widget-line2">
                {{ card.widget.line2 }}
              </p>
            </div>
          </div>

          <!-- Bottom Inset Content Box -->
          <div class="ar-fcard__body">
            <div class="ar-fcard__copy">
              <h3>{{ card.title }}</h3>
              <p>{{ card.description }}</p>
            </div>

            <!-- Unclickable Status Strip -->
            <div class="ar-fcard__status" aria-hidden="true">
              <span class="ar-fcard__status-dot"></span>
              <span>{{ card.statusLabel }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>