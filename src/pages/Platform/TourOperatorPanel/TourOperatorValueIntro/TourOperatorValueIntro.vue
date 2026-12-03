<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  tourOperatorValueIntro,
  tourOperatorFeatures
} from './TourOperatorValueIntro.js'

import './TourOperatorValueIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

const activeIndex = ref(0)

let observer = null

const toggleFeature = (index) => {
  activeIndex.value =
    activeIndex.value === index ? -1 : index
}

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (
    reducedMotion ||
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
      class="tour-operator-value-intro"
      :class="{
        'tour-operator-value-intro--js': ready,
        'tour-operator-value-intro--visible': visible
      }"
    >

      <div class="tour-operator-value-intro__grid">

        <!-- ==================================
             LEFT CONTENT
        =================================== -->

        <div
          class="
            tour-operator-value-intro__left
            tour-operator-value-intro__reveal
          "
        >

          <div class="tour-operator-value-intro__heading">

            <h2>
              {{ tourOperatorValueIntro.title }}
            </h2>

          </div>

          <!-- Main landscape image -->

          <div class="tour-operator-value-intro__main-media">

            <img
              v-if="tourOperatorValueIntro.image"
              :src="tourOperatorValueIntro.image"
              :alt="tourOperatorValueIntro.alt"
              loading="lazy"
              decoding="async"
            />

          </div>

        </div>

        <!-- ==================================
             RIGHT CONTENT
        =================================== -->

        <div
          class="
            tour-operator-value-intro__right
            tour-operator-value-intro__reveal
          "
        >

          <div class="tour-operator-value-intro__accordion">

            <article
              v-for="(feature, index) in tourOperatorFeatures"
              :key="feature.id"
              class="tour-operator-value-intro__item"
              :class="{
                'tour-operator-value-intro__item--active':
                  activeIndex === index
              }"
              :style="{
                '--tour-operator-value-intro-index': index
              }"
            >

              <!-- Accordion heading -->

              <h3 class="tour-operator-value-intro__item-heading">

                <button
                  type="button"
                  class="tour-operator-value-intro__trigger"
                  :id="`tour-operator-value-intro-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`tour-operator-value-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >

                  <span class="tour-operator-value-intro__number">

                    {{ feature.id }}.

                  </span>

                  <span class="tour-operator-value-intro__item-title">

                    {{ feature.title }}

                  </span>

                  <span
                    class="tour-operator-value-intro__arrow"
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

              <!-- Expandable content -->

              <div
                :id="`tour-operator-value-intro-panel-${feature.id}`"
                class="tour-operator-value-intro__expand"
                role="region"
                :aria-labelledby="`tour-operator-value-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >

                <div class="tour-operator-value-intro__expand-inner">

                  <div class="tour-operator-value-intro__detail">

                    <div class="tour-operator-value-intro__detail-content">

                      <p>
                        {{ feature.description }}
                      </p>

                    </div>

                    <div
                      v-if="feature.image"
                      class="tour-operator-value-intro__detail-media"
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

          <!-- Paragraph in the bottom right corner -->

          <p
            v-if="tourOperatorValueIntro.note"
            class="tour-operator-value-intro__note"
          >
            {{ tourOperatorValueIntro.note }}
          </p>

        </div>

      </div>

    </div>

  </CurvedSection>
</template>