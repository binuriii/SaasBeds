<script setup>
import {
  ref,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../../components/InnerPages/CurvedSection.vue'

import {
  nightAuditValueIntro,
  nightAuditFeatures
} from './NightAuditValueIntro.js'

import './NightAuditValueIntro.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)

const activeIndex = ref(1)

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
      class="night-audit-value-intro"
      :class="{
        'night-audit-value-intro--js': ready,
        'night-audit-value-intro--visible': visible
      }"
    >

      <div class="night-audit-value-intro__grid">

        <!-- ==================================
             LEFT CONTENT
        =================================== -->

        <div
          class="
            night-audit-value-intro__left
            night-audit-value-intro__reveal
          "
        >

          <div class="night-audit-value-intro__heading">

            <h2>
              {{ nightAuditValueIntro.title }}
            </h2>

          </div>

          <!-- Main landscape image -->

          <div class="night-audit-value-intro__main-media">

            <img
              v-if="nightAuditValueIntro.image"
              :src="nightAuditValueIntro.image"
              :alt="nightAuditValueIntro.alt"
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
            night-audit-value-intro__right
            night-audit-value-intro__reveal
          "
        >

          <div class="night-audit-value-intro__accordion">

            <article
              v-for="(feature, index) in nightAuditFeatures"
              :key="feature.id"
              class="night-audit-value-intro__item"
              :class="{
                'night-audit-value-intro__item--active':
                  activeIndex === index
              }"
              :style="{
                '--night-audit-value-intro-index': index
              }"
            >

              <!-- Accordion heading -->

              <h3 class="night-audit-value-intro__item-heading">

                <button
                  type="button"
                  class="night-audit-value-intro__trigger"
                  :id="`night-audit-value-intro-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`night-audit-value-intro-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >

                  <span class="night-audit-value-intro__number">

                    {{ feature.id }}.

                  </span>

                  <span class="night-audit-value-intro__item-title">

                    {{ feature.title }}

                  </span>

                  <span
                    class="night-audit-value-intro__arrow"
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
                :id="`night-audit-value-intro-panel-${feature.id}`"
                class="night-audit-value-intro__expand"
                role="region"
                :aria-labelledby="`night-audit-value-intro-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >

                <div class="night-audit-value-intro__expand-inner">

                  <div class="night-audit-value-intro__detail">

                    <div class="night-audit-value-intro__detail-content">

                      <p>
                        {{ feature.description }}
                      </p>

                    </div>

                    <div
                      v-if="feature.image"
                      class="night-audit-value-intro__detail-media"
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
            v-if="nightAuditValueIntro.note"
            class="night-audit-value-intro__note"
          >
            {{ nightAuditValueIntro.note }}
          </p>

        </div>

      </div>

    </div>

  </CurvedSection>
</template>