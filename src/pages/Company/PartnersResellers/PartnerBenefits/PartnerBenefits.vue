<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { partnerBenefits, benefits } from './PartnerBenefits.js'
import './PartnerBenefits.css'

const root = ref(null)
const visible = ref(false)
const ready = ref(false)
const activeIndex = ref(0)

let observer = null

const toggleFeature = (index) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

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
  <section
    ref="root"
    class="pb section"
    :class="{ 'pb--js': ready, 'pb--visible': visible }"
    aria-labelledby="partner-benefits-title"
  >
    <div class="container">
      <div class="pb__grid">

        <!-- LEFT -->
        <div class="pb__left pb__reveal">
          <div class="pb__heading">
            <h2 id="partner-benefits-title">{{ partnerBenefits.title }}</h2>
          </div>

          <div class="pb__main-media">
            <img
              v-if="partnerBenefits.image"
              :src="partnerBenefits.image"
              :alt="partnerBenefits.alt"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <!-- RIGHT -->
        <div class="pb__right pb__reveal">
          <div class="pb__accordion">

            <article
              v-for="(feature, index) in benefits"
              :key="feature.id"
              class="pb__item"
              :class="{ 'pb__item--active': activeIndex === index }"
              :style="{ '--pb-index': index }"
            >
              <h3 class="pb__item-heading">
                <button
                  type="button"
                  class="pb__trigger"
                  :id="`pb-trigger-${feature.id}`"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`pb-panel-${feature.id}`"
                  @click="toggleFeature(index)"
                >
                  <span class="pb__number">{{ feature.id }}.</span>
                  <span class="pb__item-title">{{ feature.title }}</span>
                  <span class="pb__arrow" aria-hidden="true">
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
                :id="`pb-panel-${feature.id}`"
                class="pb__expand"
                role="region"
                :aria-labelledby="`pb-trigger-${feature.id}`"
                :aria-hidden="activeIndex !== index"
                :inert="activeIndex !== index"
              >
                <div class="pb__expand-inner">
                  <div class="pb__detail">
                    <div class="pb__detail-content">
                      <p>{{ feature.description }}</p>
                    </div>

                    <div v-if="feature.image" class="pb__detail-media">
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

          <p v-if="partnerBenefits.note" class="pb__note">
            {{ partnerBenefits.note }}
          </p>
        </div>

      </div>
    </div>
  </section>
</template>