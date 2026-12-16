<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { firstPmsIntro, firstPmsFeatures } from './FirstHotelPMSIntroData.js'
import './FirstHotelPMSIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const activeIndex = ref(0)

let observer

const toggleFeature = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}

onMounted(() => {
  if (!root.value) return
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !('IntersectionObserver' in window)
  ) {
    visible.value = true
    return
  }
  ready.value = true
  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    { threshold: 0.08 }
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <CurvedSection tone="white">
    <div
      ref="root"
      class="fpi"
      :class="{
        'fpi--js': ready,
        'fpi--visible': visible
      }"
    >
      <div class="fpi__grid">
        <div class="fpi__left fpi__reveal">
          <div class="fpi__heading">
            <h2>{{ firstPmsIntro.title }}</h2>
          </div>

          <div class="fpi__main-media" v-if="firstPmsIntro.image">
            <img
              :src="firstPmsIntro.image"
              :alt="firstPmsIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="fpi__right fpi__reveal">
          <div class="fpi__accordion">
            <article
              v-for="(feature, index) in firstPmsFeatures"
              :key="feature.id"
              class="fpi__item"
              :class="{ 'fpi__item--active': activeIndex === index }"
              :style="{ '--fpi-index': index }"
            >
              <h3 class="fpi__item-heading">
                <button
                  type="button"
                  class="fpi__trigger"
                  :id="`fpi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`fpi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="fpi__number">{{ feature.id }}.</span>
                  <span class="fpi__item-title">{{ feature.title }}</span>
                  <span class="fpi__arrow" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </span>
                </button>
              </h3>

              <div
                :id="`fpi-panel-${feature.id}`"
                class="fpi__expand"
                role="region"
                :aria-labelledby="`fpi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="fpi__expand-inner">
                  <div class="fpi__detail">
                    <div class="fpi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="fpi__detail-media">
                      <img
                        :src="feature.image"
                        :alt="feature.alt"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>