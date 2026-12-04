<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  payValueIntro,
  payFeatures
} from './PaymentValueIntro.js'

import './PaymentValueIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const activeIndex = ref(0)

let observer

const toggleFeature = (index) => {
  activeIndex.value =
    activeIndex.value === index ? -1 : index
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
    {
      threshold: 0.08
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
      class="pay-value-intro"
      :class="{
        'pay-value-intro--js': ready,
        'pay-value-intro--visible': visible
      }"
    >
      <div class="pay-value-intro__grid">

        <!-- LEFT SIDE -->
        <div
          class="pay-value-intro__left pay-value-intro__reveal"
        >
          <div class="pay-value-intro__heading">
            <h2>{{ payValueIntro.title }}</h2>
          </div>

          <div
            v-if="payValueIntro.image"
            class="pay-value-intro__main-media"
          >
            <img
              :src="payValueIntro.image"
              :alt="payValueIntro.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <!-- RIGHT SIDE -->
        <div
          class="pay-value-intro__right pay-value-intro__reveal"
        >
          <div class="pay-value-intro__accordion">

            <article
              v-for="(feature, index) in payFeatures"
              :key="feature.id"
              class="pay-value-intro__item"
              :class="{
                'pay-value-intro__item--active':
                  activeIndex === index
              }"
              :style="{
                '--pay-value-intro-index': index
              }"
            >
              <h3 class="pay-value-intro__item-heading">
                <button
                  type="button"
                  class="pay-value-intro__trigger"
                  :id="`pay-value-intro-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`pay-value-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="pay-value-intro__number">
                    {{ feature.id }}.
                  </span>

                  <span class="pay-value-intro__item-title">
                    {{ feature.title }}
                  </span>

                  <span
                    class="pay-value-intro__arrow"
                    aria-hidden="true"
                  >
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

              <!-- EXPANDABLE CONTENT -->
              <div
                :id="`pay-value-intro-panel-${feature.id}`"
                class="pay-value-intro__expand"
                role="region"
                :aria-labelledby="`pay-value-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="pay-value-intro__expand-inner">
                  <div class="pay-value-intro__detail">

                    <div class="pay-value-intro__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>

                    <div
                      v-if="feature.image"
                      class="pay-value-intro__detail-media"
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
        </div>

      </div>
    </div>
  </CurvedSection>
</template>