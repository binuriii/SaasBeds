<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  channelValueIntro,
  channelFeatures
} from './ChannelValueIntro.js'

import './ChannelValueIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

const activeIndex = ref(1)

let observer = null

const toggleFeature = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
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

  ready.value = true

  observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    { threshold: 0.08 }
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
      class="channel-value-intro"
      :class="{
        'channel-value-intro--js': ready,
        'channel-value-intro--visible': visible
      }"
    >
      <div class="channel-value-intro__grid">

        <!-- LEFT -->
        <div class="channel-value-intro__left channel-value-intro__reveal">
          <div class="channel-value-intro__heading">
            <h2>{{ channelValueIntro.title }}</h2>
          </div>

          <div class="channel-value-intro__main-media">
            <img
              v-if="channelValueIntro.image"
              :src="channelValueIntro.image"
              :alt="channelValueIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <!-- RIGHT -->
        <div class="channel-value-intro__right channel-value-intro__reveal">
          <div class="channel-value-intro__accordion">

            <article
              v-for="(feature, index) in channelFeatures"
              :key="feature.id"
              class="channel-value-intro__item"
              :class="{
                'channel-value-intro__item--active': activeIndex === index
              }"
              :style="{ '--channel-value-intro-index': index }"
            >
              <h3 class="channel-value-intro__item-heading">
                <button
                  type="button"
                  class="channel-value-intro__trigger"
                  :id="`channel-value-intro-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`channel-value-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="channel-value-intro__number">{{ feature.id }}.</span>
                  <span class="channel-value-intro__item-title">{{ feature.title }}</span>
                  <span class="channel-value-intro__arrow" aria-hidden="true">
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
                :id="`channel-value-intro-panel-${feature.id}`"
                class="channel-value-intro__expand"
                role="region"
                :aria-labelledby="`channel-value-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="channel-value-intro__expand-inner">
                  <div class="channel-value-intro__detail">
                    <div class="channel-value-intro__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>

                    <div
                      v-if="feature.image"
                      class="channel-value-intro__detail-media"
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

          <p
            v-if="channelValueIntro.note"
            class="channel-value-intro__note"
          >
            {{ channelValueIntro.note }}
          </p>
        </div>

      </div>
    </div>
  </CurvedSection>
</template>