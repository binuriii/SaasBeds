<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  foodOrderingValueIntro,
  foodOrderingFeatures
} from './FoodOrderingValueIntro.js'

import './FoodOrderingValueIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

const activeIndex = ref(3)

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
      class="food-ordering-value-intro"
      :class="{
        'food-ordering-value-intro--js': ready,
        'food-ordering-value-intro--visible': visible
      }"
    >

      <div class="food-ordering-value-intro__grid">

        <!-- ==================================
             LEFT CONTENT
        =================================== -->

        <div
          class="
            food-ordering-value-intro__left
            food-ordering-value-intro__reveal
          "
        >

          <div class="food-ordering-value-intro__heading">

            <h2>
              {{ foodOrderingValueIntro.title }}
            </h2>

          </div>

          <!-- Main landscape image -->

          <div class="food-ordering-value-intro__main-media">

            <img
              v-if="foodOrderingValueIntro.image"
              :src="foodOrderingValueIntro.image"
              :alt="foodOrderingValueIntro.alt"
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
            food-ordering-value-intro__right
            food-ordering-value-intro__reveal
          "
        >

          <div class="food-ordering-value-intro__accordion">

            <article
              v-for="(feature, index) in foodOrderingFeatures"
              :key="feature.id"
              class="food-ordering-value-intro__item"
              :class="{
                'food-ordering-value-intro__item--active':
                  activeIndex === index
              }"
              :style="{
                '--food-ordering-value-intro-index': index
              }"
            >

              <!-- Accordion heading -->

              <h3 class="food-ordering-value-intro__item-heading">

                <button
                  type="button"
                  class="food-ordering-value-intro__trigger"
                  :id="`food-ordering-value-intro-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`food-ordering-value-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >

                  <span class="food-ordering-value-intro__number">

                    {{ feature.id }}.

                  </span>

                  <span class="food-ordering-value-intro__item-title">

                    {{ feature.title }}

                  </span>

                  <span
                    class="food-ordering-value-intro__arrow"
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
                :id="`food-ordering-value-intro-panel-${feature.id}`"
                class="food-ordering-value-intro__expand"
                role="region"
                :aria-labelledby="`food-ordering-value-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >

                <div class="food-ordering-value-intro__expand-inner">

                  <div class="food-ordering-value-intro__detail">

                    <div class="food-ordering-value-intro__detail-content">

                      <p>
                        {{ feature.description }}
                      </p>

                    </div>

                    <div
                      v-if="feature.image"
                      class="food-ordering-value-intro__detail-media"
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
            v-if="foodOrderingValueIntro.note"
            class="food-ordering-value-intro__note"
          >
            {{ foodOrderingValueIntro.note }}
          </p>

        </div>

      </div>

    </div>

  </CurvedSection>
</template>