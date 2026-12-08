<script setup>
import {
  ref,
  watch,
  onMounted,
  onBeforeUnmount
} from 'vue'

import CurvedSection from '../../../components/InnerPages/CurvedSection.vue'

import {
  showcase,
  teamImage,
  hotelImage,
  platformInfo,
  dashboard
} from './AIAgentsShowcaseData.js'

import './AIAgentsShowcase.css'

const root = ref(null)
const visible = ref(false)

let observer = null

const step = ref(0)
const reduced = ref(false)

const STEP_MS = 1500
const TOTAL_STEPS = 11

let timer = null

function stopDemo() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

function startDemo() {
  stopDemo()
  step.value = 0

  timer = setInterval(() => {
    step.value = (step.value + 1) % TOTAL_STEPS
  }, STEP_MS)
}

watch(visible, isVisible => {
  if (reduced.value) return

  if (isVisible) startDemo()
  else stopDemo()
})

/* =========================================
   SCROLL ANIMATION
========================================= */

onMounted(() => {
  if (!root.value) return

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  if (
    reducedMotion ||
    !('IntersectionObserver' in window)
  ) {
    reduced.value = true
    step.value = 99
    visible.value = true
    return
  }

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
  stopDemo()
})
</script>

<template>
  <CurvedSection tone="white">

    <div
      ref="root"
      class="fsh"
      :class="{ 'fsh--visible': visible }"
    >

      <div class="fsh__grid">

        <!-- =====================================
             LEFT SIDE
        ====================================== -->

        <div class="fsh__left">

          <!-- Heading and paragraph -->

          <div class="fsh__heading fsh-reveal">

            <div class="fsh__heading-row">

              <h2>
                {{ showcase.title }}
              </h2>
 

            </div>

            <p class="lead">
              {{ showcase.description }}
            </p>

          </div>

          <!-- Feature tags -->

          <div class="fsh__tags">

            <span
              v-for="(feature, index) in showcase.features"
              :key="feature"
              class="fsh__tag"
              :style="{ '--index': index }"
            >
              {{ feature }}
            </span>

          </div>

          <!-- =====================================
               BOTTOM LEFT AREA
          ====================================== -->

          <div class="fsh__bottom">

            <!-- Small portrait image -->

            <article class="fsh__portrait fsh-reveal">

              <img
                :src="teamImage.src"
                :alt="teamImage.alt"
                class="fsh__portrait-image"
                loading="lazy"
                decoding="async"
              />

              <div class="fsh__portrait-overlay"></div>

              <div class="fsh__portrait-content">

                <span class="fsh__portrait-label">
                  {{ teamImage.label }}
                </span>

                <span class="fsh__portrait-caption">
                  {{ teamImage.caption }}
                </span>

                <!-- Decorative animated line -->

                <div
                  class="fsh__portrait-progress"
                  aria-hidden="true"
                >
                  <span></span>
                </div>

              </div>

            </article>

            <!-- Supporting content -->

            <article class="fsh__info fsh-reveal">

              <div class="fsh__info-top">

                <h3>
                  {{ platformInfo.title }}
                </h3>

                <p class="fsh__subtitle">
                  {{ platformInfo.subtitle }}
                </p>

                <div class="fsh__highlight">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9"/>
                    <path d="m8 12 3 3 5-6"/>
                  </svg>

                  <span>
                    {{ platformInfo.highlight }}
                  </span>

                </div>

              </div>

              <div class="fsh__info-bottom">

                <p class="fsh__info-description">
                  {{ platformInfo.description }}
                </p>

              </div>

            </article>

          </div>

        </div>

        <!-- =====================================
             RIGHT SIDE — LARGE HOTEL IMAGE
        ====================================== -->

        <article class="fsh__visual fsh-reveal">

          <img
            :src="hotelImage.src"
            :alt="hotelImage.alt"
            class="fsh__hotel-image"
            loading="lazy"
            decoding="async"
          />

          <div class="fsh__visual-overlay"></div>

          <!-- Floating dashboard: animated agent demo -->

          <div class="fsh__dashboard">

            <div class="fsh__chart-header">

              <span>{{ dashboard.label }}</span>

              <span class="fsh__chart-status">
                <i></i>
                {{ dashboard.status }}
              </span>

            </div>

            <div class="fsh__lanes">

              <div
                v-for="(lane, i) in dashboard.lanes"
                :key="lane.id"
                class="fsh__lane"
              >

                <div class="fsh__lane-head">

                  <span class="fsh__lane-icon" aria-hidden="true">

                    <svg
                      v-if="lane.icon === 'headset'"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 13v-1a8 8 0 0 1 16 0v1"/>
                      <rect x="3" y="13" width="4" height="6" rx="1.5"/>
                      <rect x="17" y="13" width="4" height="6" rx="1.5"/>
                    </svg>

                    <svg
                      v-else
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>
                    </svg>

                  </span>

                  <span class="fsh__lane-title">
                    <strong>{{ lane.name }}</strong>
                    <span>{{ lane.audience }}</span>
                  </span>

                </div>

                <div class="fsh__chat">

                  <div
                    class="fsh__bubble fsh__bubble--user"
                    :class="{ 'is-on': step >= 1 + i * 3 }"
                  >
                    {{ lane.question }}
                  </div>

                  <div class="fsh__slot">

                    <div
                      class="fsh__bubble fsh__bubble--agent fsh__typing"
                      :class="{ 'is-on': step === 2 + i * 3 }"
                      aria-hidden="true"
                    >
                      <span></span><span></span><span></span>
                    </div>

                    <div
                      class="fsh__bubble fsh__bubble--agent"
                      :class="{ 'is-on': step >= 3 + i * 3 }"
                    >
                      {{ lane.reply }}
                    </div>

                  </div>

                  <span
                    v-if="lane.action"
                    class="fsh__chip"
                    :class="{ 'is-on': step >= 4 + i * 3 }"
                  >
                    {{ lane.action }}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </article>

      </div>

    </div>

  </CurvedSection>
</template>