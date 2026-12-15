<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'
import { twoAgentsIntro, agentFeatures } from './TwoAgents.js'
import './TwoAgents.css'

const root = ref(null),
  visible = ref(false),
  ready = ref(false),
  activeIndex = ref(1)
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
      class="ai-value-intro"
      :class="{
        'ai-value-intro--js': ready,
        'ai-value-intro--visible': visible
      }"
    >
      <div class="ai-value-intro__grid">
        <div class="ai-value-intro__left ai-value-intro__reveal">
          <div class="ai-value-intro__heading">
            <h2>{{ twoAgentsIntro.title }}</h2>
          </div>
          <div v-if="twoAgentsIntro.image" class="ai-value-intro__main-media">
            <img
              :src="twoAgentsIntro.image"
              :alt="twoAgentsIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div class="ai-value-intro__right ai-value-intro__reveal">
          <div class="ai-value-intro__accordion">
            <article
              v-for="(feature, index) in agentFeatures"
              :key="feature.id"
              class="ai-value-intro__item"
              :class="{ 'ai-value-intro__item--active': activeIndex === index }"
              :style="{ '--ai-value-intro-index': index }"
            >
              <h3 class="ai-value-intro__item-heading">
                <button
                  :id="`ai-value-intro-trigger-${feature.id}`"
                  type="button"
                  class="ai-value-intro__trigger"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`ai-value-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="ai-value-intro__number">{{ feature.id }}.</span>
                  <span class="ai-value-intro__item-title">{{
                    feature.title
                  }}</span>
                  <span class="ai-value-intro__arrow" aria-hidden="true">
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
                :id="`ai-value-intro-panel-${feature.id}`"
                class="ai-value-intro__expand"
                role="region"
                :aria-labelledby="`ai-value-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="ai-value-intro__expand-inner">
                  <div class="ai-value-intro__detail">
                    <div class="ai-value-intro__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>
                    <div
                      v-if="feature.image"
                      class="ai-value-intro__detail-media"
                    >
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
          <div v-if="twoAgentsIntro.note" class="ai-value-intro__note">
            <p>{{ twoAgentsIntro.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </CurvedSection>
</template>