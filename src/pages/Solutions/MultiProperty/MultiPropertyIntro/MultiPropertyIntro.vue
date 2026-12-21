<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { multiPropertyIntro, multiPropertyFeatures } from './MultiPropertyIntroData.js'
import './MultiPropertyIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const activeIndex = ref(1)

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
      class="mpi"
      :class="{
        'mpi--js': ready,
        'mpi--visible': visible
      }"
    >
      <div class="mpi__grid">
        <div class="mpi__left mpi__reveal">
          <div class="mpi__heading">
            <h2>{{ multiPropertyIntro.title }}</h2>
          </div>

          <div class="mpi__main-media" v-if="multiPropertyIntro.image">
            <img
              :src="multiPropertyIntro.image"
              :alt="multiPropertyIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="mpi__right mpi__reveal">
          <div class="mpi__accordion">
            <article
              v-for="(feature, index) in multiPropertyFeatures"
              :key="feature.id"
              class="mpi__item"
              :class="{ 'mpi__item--active': activeIndex === index }"
              :style="{ '--mpi-index': index }"
            >
              <h3 class="mpi__item-heading">
                <button
                  type="button"
                  class="mpi__trigger"
                  :id="`mpi-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`mpi-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="mpi__number">{{ feature.id }}.</span>
                  <span class="mpi__item-title">{{ feature.title }}</span>
                  <span class="mpi__arrow" aria-hidden="true">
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
                :id="`mpi-panel-${feature.id}`"
                class="mpi__expand"
                role="region"
                :aria-labelledby="`mpi-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="mpi__expand-inner">
                  <div class="mpi__detail">
                    <div class="mpi__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div v-if="feature.image" class="mpi__detail-media">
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