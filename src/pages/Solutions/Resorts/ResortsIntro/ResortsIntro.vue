<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { resortsIntro, resortsFeatures } from './ResortsIntroData.js'
import './ResortsIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const activeIndex = ref(0)

let observer

const toggleFeature = index => {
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
      class="resorts-intro"
      :class="{
        'resorts-intro--js': ready,
        'resorts-intro--visible': visible
      }"
    >
      <div class="resorts-intro__grid">
        <div class="resorts-intro__left resorts-intro__reveal">
          <div class="resorts-intro__heading">
            <h2>{{ resortsIntro.title }}</h2>
          </div>

          <div class="resorts-intro__main-media" v-if="resortsIntro.image">
            <img
              :src="resortsIntro.image"
              :alt="resortsIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="resorts-intro__right resorts-intro__reveal">
          <div class="resorts-intro__accordion">
            <article
              v-for="(feature, index) in resortsFeatures"
              :key="feature.id"
              class="resorts-intro__item"
              :class="{ 'resorts-intro__item--active': activeIndex === index }"
              :style="{ '--resorts-intro-index': index }"
            >
              <h3 class="resorts-intro__item-heading">
                <button
                  type="button"
                  class="resorts-intro__trigger"
                  :id="`resorts-intro-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`resorts-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="resorts-intro__number">{{ feature.id }}.</span>
                  <span class="resorts-intro__item-title">{{ feature.title }}</span>
                  <span class="resorts-intro__arrow" aria-hidden="true">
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
                :id="`resorts-intro-panel-${feature.id}`"
                class="resorts-intro__expand"
                role="region"
                :aria-labelledby="`resorts-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="resorts-intro__expand-inner">
                  <div class="resorts-intro__detail">
                    <div class="resorts-intro__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="resorts-intro__detail-media">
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