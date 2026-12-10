<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'
import { ourStoryData } from './OurStory.js'
import './OurStory.css'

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
  <CurvedSection tone="white">
    <div
      ref="root"
      class="os-sec"
      :class="{ 'os-sec--visible': visible }"
    >
      <!-- Centered Two-Line Heading -->
      <div class="os-sec__header os-reveal">
        <h2>
          <span>{{ ourStoryData.headingLine1 }}</span>
          <span>{{ ourStoryData.headingLine2 }}</span>
        </h2>
      </div>

      <!-- Rounded Container Box -->
      <div class="os-sec__card os-reveal">
        <!-- Left Rounded Visual Card -->
        <div class="os-sec__media">
          <div class="os-sec__media-badge">
            <span class="os-sec__media-dot" aria-hidden="true"></span>
            <span>{{ ourStoryData.visualCard.badge }}</span>
          </div>

          <div class="os-sec__media-body">
            <h3>{{ ourStoryData.visualCard.title }}</h3>
            <p>{{ ourStoryData.visualCard.subtitle }}</p>
          </div>

          <div class="os-sec__media-pills">
            <div
              v-for="pillar in ourStoryData.visualCard.pillars"
              :key="pillar"
              class="os-sec__media-pill"
            >
              <svg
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
              <span>{{ pillar }}</span>
            </div>
          </div>
        </div>

        <!-- Right Column: Lead Copy & Two Check Items -->
        <div class="os-sec__content">
          <p class="os-sec__lead">
            {{ ourStoryData.leadParagraph }}
          </p>

          <div class="os-sec__list">
            <article
              v-for="item in ourStoryData.highlights"
              :key="item.id"
              class="os-sec__item"
            >
              <div class="os-sec__item-head">
                <span class="os-sec__check" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h3>{{ item.title }}</h3>
              </div>

              <p>{{ item.description }}</p>
            </article>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>