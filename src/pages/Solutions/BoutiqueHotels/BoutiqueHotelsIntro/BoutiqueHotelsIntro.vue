<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { boutiqueIntro, boutiqueFeatures } from './BoutiqueHotelsIntroData.js'
import './BoutiqueHotelsIntro.css'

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
      class="bhi"
      :class="{
        'bhi--js': ready,
        'bhi--visible': visible
      }"
    >
      <div class="bhi__grid">
        <div class="bhi__left bhi__reveal">
          <div class="bhi__heading">
            <h2>{{ boutiqueIntro.title }}</h2>
          </div>

          <div class="bhi__main-media" v-if="boutiqueIntro.image">
            <img
              :src="boutiqueIntro.image"
              :alt="boutiqueIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="bhi__right bhi__reveal">
          <div class="bhi__accordion">
            <article
              v-for="(feature, index) in boutiqueFeatures"
              :key="feature.id"
              class="bhi__item"
              :class="{ 'bhi__item--active': activeIndex === index }"
              :style="{ '--bhi-index': index }"
            >
              <h3 class="bhi__item-heading">
                <button
                  type="button"
                  class="bhi__trigger"
                  :id="`bhi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`bhi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="bhi__number">{{ feature.id }}.</span>
                  <span class="bhi__item-title">{{ feature.title }}</span>
                  <span class="bhi__arrow" aria-hidden="true">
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
                :id="`bhi-panel-${feature.id}`"
                class="bhi__expand"
                role="region"
                :aria-labelledby="`bhi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="bhi__expand-inner">
                  <div class="bhi__detail">
                    <div class="bhi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="bhi__detail-media">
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